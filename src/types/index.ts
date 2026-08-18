/**
 * CAFÉ OS — Radar Café IA
 * Type Definitions for Coffee Farm Management & AI Intelligence Platform
 */

export type AppTheme = 'dark' | 'light';

export type UserRole = 
  | 'ADMIN' 
  | 'PROPRIETARIO' 
  | 'GERENTE' 
  | 'TECNICO' 
  | 'TRABALHADOR' 
  | 'CONSULTOR'
  | 'PRODUTOR'
  | 'AGRONOMO'
  | 'OPERADOR'
  | 'INVESTIDOR';

export type PlanTier = 
  | 'GRATUITO' 
  | 'BASICO' 
  | 'PRO' 
  | 'PREMIUM' 
  | 'EMPRESARIAL';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  phoneNumber?: string;
  role: UserRole;
  propertyIds: string[];
  activePropertyId?: string;
  createdAt: string;
}

export interface FeatureFlags {
  module_finance_enabled: boolean;
  module_weather_enabled: boolean;
  module_vision_enabled: boolean;
  module_satellite_enabled: boolean;
  module_oracle_enabled: boolean;
  module_soil_enabled: boolean;
  module_irrigation_enabled: boolean;
  module_harvest_enabled: boolean;
  module_quality_enabled: boolean;
  module_inventory_enabled: boolean;
  module_labor_enabled: boolean;
  module_machinery_enabled: boolean;
  module_commercial_enabled: boolean;
}

export interface Property {
  id: string;
  name: string;
  ownerName: string;
  location: string; // e.g. "Conselheiro Pena - MG, Vale do Rio Doce"
  municipality: string;
  state: string;
  latitude: number;
  longitude: number;
  totalAreaHa: number;
  altitudeMeters: number;
  productionType: 'Conilon' | 'Arábica' | 'Misto';
  registeredAt: string;
  status: 'ACTIVE' | 'INACTIVE';
  demo?: boolean;
  mode?: 'FAMILIAR' | 'EMPRESARIAL';
}

export interface Plot {
  id: string;
  propertyId: string;
  name: string; // e.g. "Talhão 01 - Baixada"
  areaHa: number;
  coordinates: { lat: number; lng: number }[];
  cultivar: string; // e.g. "Catuaí Vermelho IAC 144", "Conilon Vitória"
  species: 'Arábica' | 'Conilon' | 'Robusta';
  ageYears: number;
  altitudeMeters: number;
  spacing: string; // e.g. "3.0m x 0.7m"
  irrigationType: 'Gotejamento' | 'Pivô' | 'Sequeiro' | 'Aspersão';
  historicalYieldBagsPerHa: number;
  soilType: string; // e.g. "Latossolo Vermelho Amarelo"
  status: 'PRODUCAO' | 'RENOVACAO' | 'FORMACAO' | 'POUSIO';
  notes?: string;
  demo?: boolean;
}

export interface FieldEntry {
  id: string;
  propertyId: string;
  plotId?: string;
  plotName?: string;
  date: string;
  category: 
    | 'ADUBACAO' 
    | 'PULVERIZACAO' 
    | 'CHUVA' 
    | 'IRRIGACAO' 
    | 'COLHEITA' 
    | 'MAO_DE_OBRA' 
    | 'COMPRA' 
    | 'VENDA' 
    | 'OCORRENCIA' 
    | 'MANUTENCAO' 
    | 'OBSERVACAO';
  description: string;
  rawInputText?: string;
  cost?: number;
  quantity?: number;
  unit?: string;
  workerName?: string;
  photoUrl?: string;
  audioUrl?: string;
  parsedByAI: boolean;
  missingFieldsPrompts?: string[];
  createdAt: string;
  demo?: boolean;
}

export interface Expense {
  id: string;
  propertyId: string;
  plotId?: string;
  date: string;
  category: 'Insumos' | 'Mão de Obra' | 'Combustível' | 'Manutenção' | 'Energia/Água' | 'Outros';
  description: string;
  amount: number;
  supplier?: string;
  costCenter?: string;
  demo?: boolean;
}

export interface Revenue {
  id: string;
  propertyId: string;
  plotId?: string;
  date: string;
  description: string;
  amount: number;
  bagsSold?: number;
  pricePerBag?: number;
  coffeeQuality?: string;
  buyer?: string;
  demo?: boolean;
}

export type RiskLevel = 'BAIXO' | 'MODERADO' | 'ALTO' | 'CRITICO';

export interface WeatherData {
  tempC: number;
  tempMinC: number;
  tempMaxC: number;
  humidityPct: number;
  rainMmToday: number;
  rainMm7Days: number;
  windSpeedKmH: number;
  evapotranspirationMmDay: number;
  forecast7Days: {
    date: string;
    dayName: string;
    tempMin: number;
    tempMax: number;
    rainChancePct: number;
    rainMm: number;
    condition: 'Ensolarado' | 'Parcialmente Nublado' | 'Chuva Moderada' | 'Tempestade' | 'Nublado';
  }[];
  waterRisk: RiskLevel;
  waterRiskReason: string;
}

export interface PestEvent {
  id: string;
  propertyId: string;
  plotId: string;
  plotName: string;
  pestType: 'Ferrugem do Cafeeiro' | 'Bicho-Mineiro' | 'Broca-do-Café' | 'Cercosporiose' | 'Ácaro-Vermelho' | 'Outra';
  riskLevel: RiskLevel;
  confidencePct: number;
  reason: string;
  affectedAreaPct: number;
  actionRecommendation: string;
  updatedAt: string;
  demo?: boolean;
}

export interface VisionAnalysis {
  id: string;
  propertyId: string;
  plotId?: string;
  plotName?: string;
  imageUrl: string;
  detectedIssues: string[];
  severity: RiskLevel;
  confidencePct: number;
  explanation: string;
  suggestedSteps: string[];
  agronomicDisclaimerNeeded: boolean;
  analyzedAt: string;
  demo?: boolean;
}

export interface SoilAnalysis {
  id: string;
  propertyId: string;
  plotId: string;
  plotName: string;
  date: string;
  ph: number;
  organicMatterPct: number;
  phosphorusP: number; // mg/dm³
  potassiumK: number; // mg/dm³
  calciumCa: number; // cmolc/dm³
  magnesiumMg: number; // cmolc/dm³
  sulfurS: number;
  vPercentage: number; // Base Saturation V%
  labReportPdfUrl?: string;
  aiInterpretation?: string;
  demo?: boolean;
}

export interface IrrigationLog {
  id: string;
  propertyId: string;
  plotId: string;
  plotName: string;
  date: string;
  hoursRun: number;
  waterVolumeM3: number;
  waterDepthMm: number;
  demo?: boolean;
}

export interface SatellitePlotMetric {
  plotId: string;
  plotName: string;
  ndviAverage: number; // 0.0 to 1.0
  vegetativeVigor: 'Excelente' | 'Bom' | 'Moderado' | 'Baixo';
  lastUpdated: string;
  heatmapImageUrl?: string;
}

export interface HarvestLog {
  id: string;
  propertyId: string;
  plotId: string;
  plotName: string;
  date: string;
  bagsHarvested: number;
  yieldPerHaBags: number;
  laborCost: number;
  harvestMethod: 'Manual Seletiva' | 'Manual Derriça' | 'Mecanizada';
  workersCount: number;
  demo?: boolean;
}

export interface PostHarvestLog {
  id: string;
  lotNumber: string;
  propertyId: string;
  plotId: string;
  plotName: string;
  processingMethod: 'Via Seca (Natural)' | 'Via Úmida (Cereja Descascado)' | 'Fermentação Induzida';
  moisturePct: number;
  status: 'EM_SECAGEM' | 'EM_DESCANSO' | 'ARMAZENADO' | 'COMERCIALIZADO';
  bagsCount: number;
  entryDate: string;
  demo?: boolean;
}

export interface CoffeeQualityRecord {
  id: string;
  lotNumber: string;
  propertyId: string;
  scaScore?: number; // e.g. 84.5
  cupProfile?: string; // e.g. "Notas de chocolate amargo, caramelo e acidez cítrica suave"
  screenClassification?: string; // e.g. "Peneira 17/18: 70%, Peneira 15/16: 25%"
  defectCount?: number;
  drinkType: 'Estritamente Mole' | 'Mole' | 'Apenas Mole' | 'Dura' | 'Riada' | 'Rio';
  evaluatedAt: string;
  demo?: boolean;
}

export interface InventoryItem {
  id: string;
  propertyId: string;
  name: string;
  category: 'Fertilizante' | 'Defensivo' | 'Combustível' | 'Sacaria' | 'Peça/Outro';
  quantity: number;
  unit: string;
  minQuantity: number;
  unitCost: number;
  status: 'NORMAL' | 'BAIXO' | 'CRITICO';
  demo?: boolean;
}

export interface Worker {
  id: string;
  propertyId: string;
  name: string;
  role: string;
  dailyRate: number;
  phone?: string;
  active: boolean;
  demo?: boolean;
}

export interface Machine {
  id: string;
  propertyId: string;
  name: string; // e.g. "Trator Massey Ferguson 4275"
  type: 'Trator' | 'Pulverizador' | 'Secador' | 'Derriçadora' | 'Veículo';
  hourMeter: number;
  fuelConsumptionLPerH?: number;
  nextMaintenanceHour: number;
  status: 'OPERACIONAL' | 'MANUTENCAO_PENDENTE' | 'EM_MANUTENCAO';
  demo?: boolean;
}

export interface MarketQuote {
  pricePerBagBrl: number;
  changePct: number;
  source: string; // e.g. "CEPEA / B3"
  date: string;
  arabicaType6Brl: number;
  conilonType7Brl: number;
}

export interface AlertItem {
  id: string;
  priority: RiskLevel;
  origin: string; // e.g. "Clima", "Radar Fitossanitário", "Estoque", "Máquinas"
  message: string;
  plotName?: string;
  suggestedAction?: string;
  createdAt: string;
  read: boolean;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  dataType?: 'DADO_REGISTRADO' | 'ESTIMATIVA' | 'PREVISAO' | 'INFERENCIA' | 'DADO_EXTERNO';
  timestamp: string;
}

export interface OracleSimulation {
  id: string;
  title: string;
  roiPct: number;
  yieldDeltaPct: number;
  currentScenario: {
    yieldBagsPerHa: number;
    costBrl: number;
    revenueBrl: number;
    netProfitBrl: number;
  };
  proposedScenario: {
    yieldBagsPerHa: number;
    costBrl: number;
    revenueBrl: number;
    netProfitBrl: number;
  };
  explanation: string;
}

export interface FarmHealthIndex {
  score: number; // 0 to 100
  statusText: 'Excelente' | 'Boa' | 'Atenção Necessária' | 'Crítica';
  factors: {
    name: string;
    score: number;
    weightPct: number;
    status: 'OK' | 'ALERTA' | 'CRITICO';
    description: string;
  }[];
}
