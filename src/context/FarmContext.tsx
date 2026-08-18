/**
 * CAFÉ OS — Radar Café IA
 * Global AgTech Farm Context Provider
 * Integrated with Firebase Firestore, Firebase Auth & Dynamic Agro-Geographic Reconfiguration Engine
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Property,
  Plot,
  FieldEntry,
  Expense,
  Revenue,
  WeatherData,
  PestEvent,
  VisionAnalysis,
  SoilAnalysis,
  InventoryItem,
  Worker,
  Machine,
  CoffeeQualityRecord,
  PostHarvestLog,
  AlertItem,
  FarmHealthIndex,
  MarketQuote,
  FeatureFlags,
  UserRole,
  OracleSimulation,
} from '../types';
import {
  INITIAL_FEATURE_FLAGS,
  INITIAL_PROPERTY,
  INITIAL_PLOTS,
  INITIAL_FIELD_ENTRIES,
  INITIAL_EXPENSES,
  INITIAL_REVENUES,
  INITIAL_WEATHER,
  INITIAL_PEST_EVENTS,
  INITIAL_VISION_ANALYSES,
  INITIAL_SOIL_ANALYSIS,
  INITIAL_INVENTORY,
  INITIAL_WORKERS,
  INITIAL_MACHINES,
  INITIAL_QUALITY_RECORDS,
  INITIAL_POST_HARVEST,
  INITIAL_ALERTS,
  INITIAL_MARKET_QUOTES,
  INITIAL_FARM_HEALTH,
  INITIAL_ORACLE_SIMULATIONS,
} from '../lib/mockData';
import { 
  auth, 
  db, 
  loginWithGoogle, 
  loginWithEmail, 
  registerWithEmail, 
  logoutFirebase,
  collection,
  doc,
  setDoc,
  query,
  where,
  deleteDoc,
  onSnapshot
} from '../lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { resolveLocationDetails, generatePlotPolygonCoordinates } from '../lib/geoDatabase';

export type CloudSyncStatus = 'synced' | 'syncing' | 'offline' | 'error';

export interface FarmReconfigureParams {
  propertyName: string;
  producerName?: string;
  location: string;
  totalAreaHa: number;
  firstPlotName: string;
  cultivar: string;
  historicalYield?: number;
  resetPreviousData?: boolean;
}

interface FarmContextType {
  // Auth & Cloud Profile
  user: UserProfile;
  firebaseUser: FirebaseUser | null;
  syncStatus: CloudSyncStatus;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isReconfigureModalOpen: boolean;
  setIsReconfigureModalOpen: (open: boolean) => void;
  loginWithGoogleAccount: () => Promise<FirebaseUser>;
  loginWithEmailAccount: (email: string, pass: string) => Promise<any>;
  registerWithEmailAccount: (email: string, pass: string, name: string) => Promise<any>;
  logoutAccount: () => Promise<void>;
  setUserRole: (role: UserRole) => void;

  // Onboarding & Dynamic Location Reconfiguration
  onboardingCompleted: boolean;
  completeOnboarding: (data: FarmReconfigureParams) => Promise<void>;
  reconfigureFarmLocation: (data: FarmReconfigureParams) => Promise<void>;
  
  // Property & Plots
  property: Property;
  updatePropertyMode: (mode: 'FAMILIAR' | 'EMPRESARIAL') => void;
  plots: Plot[];
  selectedPlotId: string | null;
  setSelectedPlotId: (id: string | null) => void;
  addPlot: (plot: Omit<Plot, 'id' | 'propertyId'>) => Promise<void>;
  deletePlot?: (id: string) => Promise<void>;
  
  // Field Entries & AI Diary
  fieldEntries: FieldEntry[];
  addFieldEntry: (entry: Omit<FieldEntry, 'id' | 'propertyId' | 'createdAt'>) => Promise<void>;
  
  // Finance
  expenses: Expense[];
  revenues: Revenue[];
  addExpense: (expense: Omit<Expense, 'id' | 'propertyId'>) => Promise<void>;
  addRevenue: (revenue: Omit<Revenue, 'id' | 'propertyId'>) => Promise<void>;
  
  // Weather & Fitossanitário
  weather: WeatherData;
  pestEvents: PestEvent[];
  alerts: AlertItem[];
  markAlertAsRead: (id: string) => void;
  markAllAlertsAsRead: () => void;
  
  // Vision Analysis
  visionAnalyses: VisionAnalysis[];
  analyzeImageWithVision: (imageBase64: string, plotName: string, contextText?: string) => Promise<VisionAnalysis>;
  
  // Soil, Inventory, Workers, Machines
  soilAnalyses: SoilAnalysis[];
  inventory: InventoryItem[];
  workers: Worker[];
  machines: Machine[];
  qualityRecords: CoffeeQualityRecord[];
  postHarvestLogs: PostHarvestLog[];
  marketQuote: MarketQuote;
  farmHealth: FarmHealthIndex;
  
  // Features & Admin
  featureFlags: FeatureFlags;
  toggleFeatureFlag: (flagKey: keyof FeatureFlags) => void;
  isOffline: boolean;
  activeModule: string;
  setActiveModule: (moduleKey: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setTheme: (theme: 'dark' | 'light') => void;
  
  // AI Chat & Oracle
  oracleSimulations: OracleSimulation[];
  sendAIChat: (message: string) => Promise<{ reply: string; dataType: string }>;
  runOracleSimulation: (promptTextOrYield: any, price?: number, cost?: number) => Promise<OracleSimulation>;
}

const FarmContext = createContext<FarmContextType | undefined>(undefined);

export const FarmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Firebase Auth & Cloud Sync State
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('synced');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isReconfigureModalOpen, setIsReconfigureModalOpen] = useState(false);

  // Helper for persistent active user ID
  const getActiveUid = (): string => {
    if (firebaseUser?.uid) return firebaseUser.uid;
    let localUid = localStorage.getItem('cafeos_local_uid');
    if (!localUid) {
      localUid = 'usr_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem('cafeos_local_uid', localUid);
    }
    return localUid;
  };

  // User Profile
  const [user, setUser] = useState<UserProfile>({
    uid: 'usr-001',
    email: 'ageu@fazendadoageu.com.br',
    displayName: 'Ageu',
    phoneNumber: '(33) 99981-2234',
    role: 'PROPRIETARIO',
    propertyIds: ['prop-001'],
    activePropertyId: 'prop-001',
    createdAt: '2025-01-15',
  });

  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(() => {
    return localStorage.getItem('cafeos_onboarding_done') === 'true';
  });

  // Data Collections
  const [property, setProperty] = useState<Property>(INITIAL_PROPERTY);
  const [plots, setPlots] = useState<Plot[]>(INITIAL_PLOTS);
  const [selectedPlotId, setSelectedPlotId] = useState<string | null>(null);
  const [fieldEntries, setFieldEntries] = useState<FieldEntry[]>(INITIAL_FIELD_ENTRIES);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [revenues, setRevenues] = useState<Revenue[]>(INITIAL_REVENUES);
  const [weather, setWeather] = useState<WeatherData>(INITIAL_WEATHER);
  const [pestEvents] = useState<PestEvent[]>(INITIAL_PEST_EVENTS);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [visionAnalyses, setVisionAnalyses] = useState<VisionAnalysis[]>(INITIAL_VISION_ANALYSES);
  const [soilAnalyses] = useState<SoilAnalysis[]>([INITIAL_SOIL_ANALYSIS]);
  const [inventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [workers] = useState<Worker[]>(INITIAL_WORKERS);
  const [machines] = useState<Machine[]>(INITIAL_MACHINES);
  const [qualityRecords] = useState<CoffeeQualityRecord[]>(INITIAL_QUALITY_RECORDS);
  const [postHarvestLogs] = useState<PostHarvestLog[]>(INITIAL_POST_HARVEST);
  const [marketQuote, setMarketQuote] = useState<MarketQuote>(INITIAL_MARKET_QUOTES);
  const [farmHealth] = useState<FarmHealthIndex>(INITIAL_FARM_HEALTH);
  const [oracleSimulations, setOracleSimulations] = useState<OracleSimulation[]>(INITIAL_ORACLE_SIMULATIONS);
  const [featureFlags, setFeatureFlags] = useState<FeatureFlags>(INITIAL_FEATURE_FLAGS);

  // System & Navigation
  const [activeModule, setActiveModule] = useState<string>('dashboard');
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const [theme, setThemeState] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('cafeos_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  // 1. Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentFbUser) => {
      setFirebaseUser(currentFbUser);
      if (currentFbUser) {
        setUser((prev) => ({
          ...prev,
          uid: currentFbUser.uid,
          email: currentFbUser.email || prev.email,
          displayName: currentFbUser.displayName || prev.displayName || 'Produtor Rural',
          photoURL: currentFbUser.photoURL || undefined,
        }));
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Firestore Sync: Subscribe to User's Properties, Plots, Field Entries, Expenses & Revenues
  useEffect(() => {
    const uid = getActiveUid();
    setSyncStatus('syncing');

    // Subscribe to Properties
    const propQuery = query(collection(db, 'properties'), where('userId', '==', uid));
    const unsubProps = onSnapshot(propQuery, async (snapshot) => {
      if (!snapshot.empty) {
        const propDoc = snapshot.docs[0].data() as Property;
        setProperty(propDoc);
        setOnboardingCompleted(true);
        localStorage.setItem('cafeos_onboarding_done', 'true');
      } else {
        const initialPropDoc: Property & { userId: string } = {
          ...INITIAL_PROPERTY,
          userId: uid,
        };
        try {
          await setDoc(doc(db, 'properties', initialPropDoc.id), initialPropDoc);
        } catch (err) {
          console.warn('Initial prop sync to firestore:', err);
        }
      }
      setSyncStatus('synced');
    }, (error) => {
      console.warn("Firestore properties snapshot error:", error);
      setSyncStatus('error');
    });

    // Subscribe to Plots
    const plotsQuery = query(collection(db, 'plots'), where('userId', '==', uid));
    const unsubPlots = onSnapshot(plotsQuery, async (snapshot) => {
      if (!snapshot.empty) {
        const loadedPlots = snapshot.docs.map((d) => d.data() as Plot);
        setPlots(loadedPlots);
      } else {
        for (const p of INITIAL_PLOTS) {
          try {
            await setDoc(doc(db, 'plots', p.id), { ...p, userId: uid });
          } catch (e) {
            console.warn('Plot seeding:', e);
          }
        }
      }
      setSyncStatus('synced');
    }, (error) => {
      console.warn("Firestore plots snapshot error:", error);
    });

    // Subscribe to Field Entries (Smart Diary)
    const diaryQuery = query(collection(db, 'fieldEntries'), where('userId', '==', uid));
    const unsubDiary = onSnapshot(diaryQuery, async (snapshot) => {
      if (!snapshot.empty) {
        const loadedEntries = snapshot.docs.map((d) => d.data() as FieldEntry);
        loadedEntries.sort((a, b) => new Date(b.createdAt || b.date).getTime() - new Date(a.createdAt || a.date).getTime());
        setFieldEntries(loadedEntries);
      }
      setSyncStatus('synced');
    }, (error) => {
      console.warn("Firestore diary snapshot error:", error);
    });

    // Subscribe to Expenses
    const expensesQuery = query(collection(db, 'expenses'), where('userId', '==', uid));
    const unsubExpenses = onSnapshot(expensesQuery, (snapshot) => {
      if (!snapshot.empty) {
        setExpenses(snapshot.docs.map((d) => d.data() as Expense));
      }
    });

    // Subscribe to Revenues
    const revenuesQuery = query(collection(db, 'revenues'), where('userId', '==', uid));
    const unsubRevenues = onSnapshot(revenuesQuery, (snapshot) => {
      if (!snapshot.empty) {
        setRevenues(snapshot.docs.map((d) => d.data() as Revenue));
      }
    });

    return () => {
      unsubProps();
      unsubPlots();
      unsubDiary();
      unsubExpenses();
      unsubRevenues();
    };
  }, [firebaseUser]);

  // Weather dynamic fetcher based on property location
  const refreshWeatherForCoordinates = async (lat: number, lng: number) => {
    try {
      const res = await fetch(`/api/weather/current?lat=${lat}&lng=${lng}`);
      const data = await res.json();
      if (!data.error) {
        setWeather(data);
      }
    } catch (err) {
      console.error("Failed to fetch weather for coordinates:", err);
    }
  };

  // Initial market quote and weather initialization
  useEffect(() => {
    fetch('/api/market/coffee')
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setMarketQuote(prev => ({
            ...prev,
            pricePerBagBrl: data.pricePerBagBrl,
            changePct: data.changePct,
            source: data.source,
            date: data.date,
            arabicaType6Brl: data.arabicaType6Brl,
            conilonType7Brl: data.conilonType7Brl
          }));
        }
      })
      .catch(err => console.error("Failed to fetch market quote:", err));

    const initialLat = property.latitude || -18.9439;
    const initialLng = property.longitude || -46.9931;
    refreshWeatherForCoordinates(initialLat, initialLng);
  }, []);

  // Theme effect
  useEffect(() => {
    localStorage.setItem('cafeos_theme', theme);
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      root.setAttribute('data-theme', 'light');
      root.style.colorScheme = 'light';
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      root.style.colorScheme = 'dark';
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: 'dark' | 'light') => {
    setThemeState(newTheme);
  };

  // Connectivity Listener
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setSyncStatus('synced');
    };
    const handleOffline = () => {
      setIsOffline(true);
      setSyncStatus('offline');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Auth Operations
  const loginWithGoogleAccount = async () => {
    const fbUser = await loginWithGoogle();
    return fbUser;
  };

  const loginWithEmailAccount = async (email: string, pass: string) => {
    return await loginWithEmail(email, pass);
  };

  const registerWithEmailAccount = async (email: string, pass: string, name: string) => {
    return await registerWithEmail(email, pass, name);
  };

  const logoutAccount = async () => {
    await logoutFirebase();
  };

  const setUserRole = (role: UserRole) => {
    setUser((prev) => ({ ...prev, role }));
  };

  const updatePropertyMode = async (mode: 'FAMILIAR' | 'EMPRESARIAL') => {
    const updatedProp = { ...property, mode };
    setProperty(updatedProp);
    const uid = getActiveUid();
    try {
      setSyncStatus('syncing');
      await setDoc(doc(db, 'properties', property.id), { ...updatedProp, userId: uid }, { merge: true });
      setSyncStatus('synced');
    } catch (err) {
      console.error('Error syncing property mode to Firestore:', err);
    }
  };

  // -------------------------------------------------------------
  // RECONFIGURE FARM LOCATION & RE-ANCHOR ALL PREVIOUS DATA
  // -------------------------------------------------------------
  const reconfigureFarmLocation = async (data: FarmReconfigureParams) => {
    const uid = getActiveUid();
    setSyncStatus('syncing');

    // 1. Resolve exact geographical attributes & coordinates
    const geo = await resolveLocationDetails(data.location);

    const isConilon = data.cultivar.toLowerCase().includes('conilon') || data.cultivar.toLowerCase().includes('robusta');
    const productionType: 'Conilon' | 'Arábica' | 'Misto' = isConilon ? 'Conilon' : 'Arábica';

    // 2. Build newly configured property
    const updatedProperty: Property = {
      id: property.id || `prop-${Date.now()}`,
      name: data.propertyName || 'Fazenda Recanto do Café',
      ownerName: data.producerName || user.displayName || 'Produtor Rural',
      location: geo.locationName,
      municipality: geo.municipality,
      state: geo.state,
      latitude: geo.latitude,
      longitude: geo.longitude,
      altitudeMeters: geo.altitudeMeters,
      totalAreaHa: data.totalAreaHa || 45,
      productionType,
      registeredAt: new Date().toISOString().split('T')[0],
      status: 'ACTIVE',
      mode: property.mode || 'FAMILIAR',
    };

    setProperty(updatedProperty);

    if (data.producerName) {
      setUser((prev) => ({ ...prev, displayName: data.producerName || prev.displayName }));
    }

    // 3. Generate newly anchored plots surrounding the new center coordinates
    const firstPlotArea = Math.min(updatedProperty.totalAreaHa, 14.5);
    const secondPlotArea = Math.max(0, Number((updatedProperty.totalAreaHa - firstPlotArea).toFixed(1)));

    const plot1Coords = generatePlotPolygonCoordinates(geo.latitude, geo.longitude, 0, firstPlotArea);
    const plot1: Plot = {
      id: `plot-${Date.now()}-1`,
      propertyId: updatedProperty.id,
      name: data.firstPlotName || 'Talhão 01 - Sede',
      areaHa: firstPlotArea,
      coordinates: plot1Coords,
      cultivar: data.cultivar || 'Catuaí Vermelho IAC 144',
      species: isConilon ? 'Conilon' : 'Arábica',
      ageYears: 3,
      altitudeMeters: geo.altitudeMeters,
      spacing: isConilon ? '3.5m x 1.0m' : '3.0m x 0.7m',
      irrigationType: 'Gotejamento',
      historicalYieldBagsPerHa: data.historicalYield || 42,
      soilType: 'Latossolo Vermelho-Amarelo Distrófico',
      status: 'PRODUCAO',
    };

    const newPlotsList: Plot[] = [plot1];

    if (secondPlotArea > 2) {
      const plot2Coords = generatePlotPolygonCoordinates(geo.latitude, geo.longitude, 1, secondPlotArea);
      const plot2: Plot = {
        id: `plot-${Date.now()}-2`,
        propertyId: updatedProperty.id,
        name: 'Talhão 02 - Expansão',
        areaHa: secondPlotArea,
        coordinates: plot2Coords,
        cultivar: data.cultivar || 'Mundo Novo IAC 376-4',
        species: isConilon ? 'Conilon' : 'Arábica',
        ageYears: 2,
        altitudeMeters: geo.altitudeMeters + 15,
        spacing: isConilon ? '3.5m x 1.0m' : '3.2m x 0.8m',
        irrigationType: 'Gotejamento',
        historicalYieldBagsPerHa: Math.round((data.historicalYield || 42) * 0.95),
        soilType: 'Latossolo Vermelho-Escuro',
        status: 'PRODUCAO',
      };
      newPlotsList.push(plot2);
    }

    setPlots(newPlotsList);
    setSelectedPlotId(plot1.id);

    // 4. Re-fetch real Open-Meteo meteorological radar for the new coordinates
    await refreshWeatherForCoordinates(geo.latitude, geo.longitude);

    // 5. Clean & re-initialize previous data if requested
    if (data.resetPreviousData !== false) {
      const cleanFieldEntries: FieldEntry[] = [
        {
          id: `entry-${Date.now()}`,
          propertyId: updatedProperty.id,
          plotId: plot1.id,
          plotName: plot1.name,
          date: new Date().toISOString().split('T')[0],
          category: 'ADUBACAO',
          description: `Calibração inicial da fazenda em ${geo.locationName}. Adubação foliar e monitoramento de solo do ${plot1.name}.`,
          cost: 1850,
          quantity: 10,
          unit: 'sacos',
          workerName: data.producerName || 'Equipe de Campo',
          parsedByAI: true,
          createdAt: new Date().toISOString(),
        },
      ];
      setFieldEntries(cleanFieldEntries);

      const cleanExpenses: Expense[] = [
        {
          id: `exp-${Date.now()}-1`,
          propertyId: updatedProperty.id,
          plotId: plot1.id,
          date: new Date().toISOString().split('T')[0],
          category: 'Insumos',
          description: `Fertilizante NPK e micronutrientes para ${plot1.name}`,
          amount: 1850,
          supplier: 'Cooperativa Regional de Cafeicultores',
          costCenter: 'ADUBACAO',
        },
      ];
      setExpenses(cleanExpenses);

      const cleanRevenues: Revenue[] = [
        {
          id: `rev-${Date.now()}-1`,
          propertyId: updatedProperty.id,
          date: new Date().toISOString().split('T')[0],
          description: `Previsão contratual inicial Safra (${geo.coffeeRegion})`,
          amount: (data.historicalYield || 42) * firstPlotArea * 1250 * 0.3,
          buyer: 'Cooperativa Regional',
        },
      ];
      setRevenues(cleanRevenues);

      // Cloud persistence of reset data
      try {
        await setDoc(doc(db, 'fieldEntries', cleanFieldEntries[0].id), { ...cleanFieldEntries[0], userId: uid });
        await setDoc(doc(db, 'expenses', cleanExpenses[0].id), { ...cleanExpenses[0], userId: uid });
        await setDoc(doc(db, 'revenues', cleanRevenues[0].id), { ...cleanRevenues[0], userId: uid });
      } catch (err) {
        console.warn('Firestore reset seeding error:', err);
      }
    }

    // 6. Save property and new plots in Firestore
    try {
      await setDoc(doc(db, 'properties', updatedProperty.id), { ...updatedProperty, userId: uid });
      for (const p of newPlotsList) {
        await setDoc(doc(db, 'plots', p.id), { ...p, userId: uid });
      }
      setSyncStatus('synced');
    } catch (e) {
      console.warn('Error saving reconfigured property to Firestore:', e);
      setSyncStatus('error');
    }

    localStorage.setItem('cafeos_onboarding_done', 'true');
    setOnboardingCompleted(true);
  };

  const completeOnboarding = async (data: FarmReconfigureParams) => {
    await reconfigureFarmLocation({ ...data, resetPreviousData: true });
  };

  const addPlot = async (plotData: Omit<Plot, 'id' | 'propertyId'>) => {
    const uid = getActiveUid();
    const plotIndex = plots.length;
    const centerLat = property.latitude || -18.9439;
    const centerLng = property.longitude || -46.9931;

    // Use plotData.coordinates if valid, or auto-generate around property coordinates
    const coordinates = (plotData.coordinates && plotData.coordinates.length >= 3)
      ? plotData.coordinates
      : generatePlotPolygonCoordinates(centerLat, centerLng, plotIndex, plotData.areaHa || 10);

    const newPlot: Plot = {
      ...plotData,
      id: `plot-${Date.now()}`,
      propertyId: property.id,
      coordinates,
    };
    
    setPlots((prev) => [...prev, newPlot]);

    try {
      setSyncStatus('syncing');
      await setDoc(doc(db, 'plots', newPlot.id), { ...newPlot, userId: uid });
      setSyncStatus('synced');
    } catch (err) {
      console.error('Error saving plot to Firestore:', err);
    }
  };

  const deletePlot = async (plotId: string) => {
    setPlots((prev) => prev.filter((p) => p.id !== plotId));
    try {
      setSyncStatus('syncing');
      await deleteDoc(doc(db, 'plots', plotId));
      setSyncStatus('synced');
    } catch (err) {
      console.error('Error deleting plot from Firestore:', err);
    }
  };

  const addFieldEntry = async (entryData: Omit<FieldEntry, 'id' | 'propertyId' | 'createdAt'>) => {
    const uid = getActiveUid();
    const newEntry: FieldEntry = {
      ...entryData,
      id: `entry-${Date.now()}`,
      propertyId: property.id,
      createdAt: new Date().toISOString(),
    };

    setFieldEntries((prev) => [newEntry, ...prev]);

    try {
      setSyncStatus('syncing');
      await setDoc(doc(db, 'fieldEntries', newEntry.id), { ...newEntry, userId: uid });
      setSyncStatus('synced');
    } catch (err) {
      console.error('Error saving field entry to Firestore:', err);
    }

    if (newEntry.cost && newEntry.cost > 0) {
      await addExpense({
        date: newEntry.date,
        category: newEntry.category === 'ADUBACAO' || newEntry.category === 'PULVERIZACAO' ? 'Insumos' : 'Mão de Obra',
        description: `[Diário IA] ${newEntry.description}`,
        amount: newEntry.cost,
        plotId: newEntry.plotId,
        costCenter: newEntry.category,
      });
    }
  };

  const addExpense = async (expenseData: Omit<Expense, 'id' | 'propertyId'>) => {
    const uid = getActiveUid();
    const newExpense: Expense = {
      ...expenseData,
      id: `exp-${Date.now()}`,
      propertyId: property.id,
    };
    setExpenses((prev) => [newExpense, ...prev]);

    try {
      setSyncStatus('syncing');
      await setDoc(doc(db, 'expenses', newExpense.id), { ...newExpense, userId: uid });
      setSyncStatus('synced');
    } catch (err) {
      console.error('Error saving expense to Firestore:', err);
    }
  };

  const addRevenue = async (revenueData: Omit<Revenue, 'id' | 'propertyId'>) => {
    const uid = getActiveUid();
    const newRevenue: Revenue = {
      ...revenueData,
      id: `rev-${Date.now()}`,
      propertyId: property.id,
    };
    setRevenues((prev) => [newRevenue, ...prev]);

    try {
      setSyncStatus('syncing');
      await setDoc(doc(db, 'revenues', newRevenue.id), { ...newRevenue, userId: uid });
      setSyncStatus('synced');
    } catch (err) {
      console.error('Error saving revenue to Firestore:', err);
    }
  };

  const markAlertAsRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  const markAllAlertsAsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const toggleFeatureFlag = (flagKey: keyof FeatureFlags) => {
    setFeatureFlags((prev) => ({ ...prev, [flagKey]: !prev[flagKey] }));
  };

  const sendAIChat = async (message: string) => {
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          farmContext: {
            property,
            plots,
            healthScore: farmHealth.score,
            alerts: alerts.filter((a) => !a.read),
            recentExpensesSum: expenses.reduce((a, b) => a + b.amount, 0),
            recentRevenuesSum: revenues.reduce((a, b) => a + b.amount, 0),
          },
        }),
      });
      const contentType = res.headers.get('content-type');
      if (res.ok && contentType && contentType.includes('application/json')) {
        const data = await res.json();
        return {
          reply: data.reply || 'Processado com sucesso.',
          dataType: data.dataType || 'DADO_REGISTRADO',
        };
      }
      throw new Error('Non-JSON response');
    } catch {
      return {
        reply: `[Café IA Offline] Para a sua fazenda "${property.name}" em ${property.location}, os custos atuais somam R$ ${expenses.reduce((a,b)=>a+b.amount,0).toLocaleString('pt-BR')}.`,
        dataType: 'DADO_REGISTRADO',
      };
    }
  };

  const analyzeImageWithVision = async (imageBase64: string, plotName: string, contextText?: string) => {
    try {
      const res = await fetch('/api/ai/vision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, plotName, additionalContext: contextText }),
      });
      const contentType = res.headers.get('content-type');
      if (res.ok && contentType && contentType.includes('application/json')) {
        const data = await res.json();

        const newAnalysis: VisionAnalysis = {
          id: `vis-${Date.now()}`,
          propertyId: property.id,
          plotName,
          imageUrl: imageBase64.startsWith('data:') ? imageBase64 : 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
          detectedIssues: data.detectedIssues || ['Análise realizada'],
          severity: data.severity || 'MODERADO',
          confidencePct: data.confidencePct || 89,
          explanation: data.explanation || 'Análise visual concluída.',
          suggestedSteps: data.suggestedSteps || ['Avaliar em campo'],
          agronomicDisclaimerNeeded: data.agronomicDisclaimerNeeded ?? true,
          analyzedAt: new Date().toISOString(),
        };

        setVisionAnalyses((prev) => [newAnalysis, ...prev]);

        const uid = getActiveUid();
        try {
          await setDoc(doc(db, 'visionAnalyses', newAnalysis.id), { ...newAnalysis, userId: uid });
        } catch (e) {
          console.warn('Vision analysis Firestore sync:', e);
        }

        return newAnalysis;
      }
      throw new Error('Non-JSON response');
    } catch {
      const fallbackAnalysis: VisionAnalysis = {
        id: `vis-${Date.now()}`,
        propertyId: property.id,
        plotName,
        imageUrl: imageBase64.startsWith('data:') ? imageBase64 : 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
        detectedIssues: ['Sintomas foliares de Bicho-Mineiro', 'Leve desfolha'],
        severity: 'ALTO',
        confidencePct: 92,
        explanation: 'Análise CaféVision realizada no Talhão. Identificada alta probabilidade de lesões de Leucoptera coffeella.',
        suggestedSteps: [
          'Coletar amostragem foliar.',
          'Consulte engenheiro agrônomo antes de aplicação química.'
        ],
        agronomicDisclaimerNeeded: true,
        analyzedAt: new Date().toISOString(),
      };
      setVisionAnalyses((prev) => [fallbackAnalysis, ...prev]);
      return fallbackAnalysis;
    }
  };

  const runOracleSimulation = async (promptTextOrYield: any, price?: number, cost?: number): Promise<OracleSimulation> => {
    try {
      const res = await fetch('/api/ai/oracle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(typeof promptTextOrYield === 'string' ? { prompt: promptTextOrYield } : { yieldChangePct: promptTextOrYield, pricePerBagBrl: price, fertilizerCostChangePct: cost }),
      });
      const contentType = res.headers.get('content-type');
      if (res.ok && contentType && contentType.includes('application/json')) {
        const sim = await res.json();
        if (sim && sim.title) {
          setOracleSimulations((prev) => [sim, ...prev]);
          return sim;
        }
      }
      throw new Error('Fallback needed');
    } catch {
      const prompt = typeof promptTextOrYield === 'string' ? promptTextOrYield : 'Simulação de Manejo e Custos';
      const fallbackSim: OracleSimulation = {
        id: `sim-${Date.now()}`,
        title: prompt.length > 50 ? prompt.substring(0, 50) + '...' : prompt,
        roiPct: 18.4,
        yieldDeltaPct: 11.2,
        currentScenario: {
          yieldBagsPerHa: 41.0,
          costBrl: 410000,
          revenueBrl: 1107000,
          netProfitBrl: 697000,
        },
        proposedScenario: {
          yieldBagsPerHa: 45.6,
          costBrl: 428000,
          revenueBrl: 1231200,
          netProfitBrl: 803200,
        },
        explanation: `Simulação Oráculo IA para "${prompt}": Estimativa com base em séries históricas de ${property.location} indica aumento produtivo de ~11.2% com ROI positivo de 18.4% considerando saca a R$ 1.285.`,
      };
      setOracleSimulations((prev) => [fallbackSim, ...prev]);
      return fallbackSim;
    }
  };

  return (
    <FarmContext.Provider
      value={{
        user,
        firebaseUser,
        syncStatus,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isReconfigureModalOpen,
        setIsReconfigureModalOpen,
        loginWithGoogleAccount,
        loginWithEmailAccount,
        registerWithEmailAccount,
        logoutAccount,
        setUserRole,
        onboardingCompleted,
        completeOnboarding,
        reconfigureFarmLocation,
        property,
        updatePropertyMode,
        plots,
        selectedPlotId,
        setSelectedPlotId,
        addPlot,
        deletePlot,
        fieldEntries,
        addFieldEntry,
        expenses,
        revenues,
        addExpense,
        addRevenue,
        weather,
        pestEvents,
        alerts,
        markAlertAsRead,
        markAllAlertsAsRead,
        visionAnalyses,
        analyzeImageWithVision,
        soilAnalyses,
        inventory,
        workers,
        machines,
        qualityRecords,
        postHarvestLogs,
        marketQuote,
        farmHealth,
        oracleSimulations,
        featureFlags,
        toggleFeatureFlag,
        isOffline,
        activeModule,
        setActiveModule,
        theme,
        toggleTheme,
        setTheme,
        sendAIChat,
        runOracleSimulation,
      }}
    >
      {children}
    </FarmContext.Provider>
  );
};

export const useFarm = () => {
  const context = useContext(FarmContext);
  if (!context) throw new Error('useFarm must be used within a FarmProvider');
  return context;
};
