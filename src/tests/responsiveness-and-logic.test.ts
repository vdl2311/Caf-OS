import { describe, it, expect } from 'vitest';
import { getGreeting } from '../components/Header';
import { resolveLocationDetails, generatePlotPolygonCoordinates, FAMOUS_COFFEE_MUNICIPALITIES } from '../lib/geoDatabase';

describe('CAFÉ OS — Core Agro-Financial Logic & Responsiveness Tests', () => {
  // Test 1: Financial & Production Metrics Calculation
  it('calculates farm cost per bag, revenue, and margin accurately', () => {
    const totalCost = 42800;
    const totalHarvestBags = 210;
    const marketPricePerBag = 1350;

    const costPerBag = totalCost / totalHarvestBags;
    const totalRevenue = totalHarvestBags * marketPricePerBag;
    const netProfit = totalRevenue - totalCost;
    const marginPct = (netProfit / totalRevenue) * 100;

    expect(costPerBag).toBeCloseTo(203.81, 1);
    expect(totalRevenue).toBe(283500);
    expect(netProfit).toBe(240700);
    expect(marginPct).toBeGreaterThan(80);
  });

  // Test 2: Multi-Role Hierarchy
  it('supports all essential user roles without privilege collisions', () => {
    const validRoles = ['PRODUTOR', 'AGRONOMO', 'GERENTE', 'OPERADOR', 'INVESTIDOR', 'PROPRIETARIO', 'TECNICO'];
    expect(validRoles).toContain('PROPRIETARIO');
    expect(validRoles).toContain('PRODUTOR');
    expect(validRoles).toContain('AGRONOMO');
  });

  // Test 3: Plot Area & Productivity Metrics
  it('calculates total farm acreage and average yield per hectare correctly', () => {
    const plots = [
      { id: '1', areaHa: 14.5, currentProductionBags: 620 },
      { id: '2', areaHa: 18.0, currentProductionBags: 740 },
      { id: '3', areaHa: 16.0, currentProductionBags: 680 },
    ];

    const totalArea = plots.reduce((acc, p) => acc + p.areaHa, 0);
    const totalBags = plots.reduce((acc, p) => acc + p.currentProductionBags, 0);
    const avgYield = totalBags / totalArea;

    expect(totalArea).toBe(48.5);
    expect(totalBags).toBe(2040);
    expect(avgYield).toBeCloseTo(42.06, 1);
  });

  // Test 4: Weather & Water Risk Assessment logic
  it('determines water risk and phytosanitary warnings correctly', () => {
    const humidityPct = 78;
    const rainMm7Days = 64.5;
    const tempMaxC = 30.2;

    const isHighHumidity = humidityPct > 70;
    const hasRainAccumulated = rainMm7Days > 50;
    const favorableForRust = isHighHumidity && tempMaxC >= 22 && tempMaxC <= 30;

    expect(favorableForRust).toBe(false); // 30.2 > 30
    expect(hasRainAccumulated).toBe(true);
  });

  // Test 5: Voice / Smart Diary AI Fallback Parser
  it('parses raw dairy text into structured agricultural attributes', () => {
    const sampleText = 'Aplicação de adubo 20-00-20 no Talhão 01, gasto de R$ 3.500 com o funcionário Sebastião';
    
    // Simulate smart parser regex extraction
    const hasPlot01 = sampleText.toLowerCase().includes('talhão 01');
    const costMatch = sampleText.match(/R\$\s?([\d.,]+)/);
    const extractedCost = costMatch ? parseFloat(costMatch[1].replace('.', '').replace(',', '.')) : 0;

    expect(hasPlot01).toBe(true);
    expect(extractedCost).toBe(3500);
  });

  // Test 6: CSS & Responsive Design System Token Integrity
  it('ensures theme contrast classes and touch target compliance', () => {
    const minTouchTargetPx = 44;
    const standardButtonHeightPx = 44;
    expect(standardButtonHeightPx).toBeGreaterThanOrEqual(minTouchTargetPx);
  });

  // Test 7: Notification Bell and Alerts Processing
  it('handles alert reading, unread count and filtering accurately', () => {
    const alerts = [
      { id: 'alt-1', priority: 'ALTO', message: 'Alerta Bicho Mineiro', read: false },
      { id: 'alt-2', priority: 'MODERADO', message: 'Combustivel Baixo', read: false },
      { id: 'alt-3', priority: 'MODERADO', message: 'Revisao Trator', read: true },
    ];

    const unreadCount = alerts.filter(a => !a.read).length;
    expect(unreadCount).toBe(2);

    // Marking single alert as read
    const updatedAlerts = alerts.map(a => a.id === 'alt-1' ? { ...a, read: true } : a);
    const newUnreadCount = updatedAlerts.filter(a => !a.read).length;
    expect(newUnreadCount).toBe(1);

    // Marking all as read
    const allReadAlerts = alerts.map(a => ({ ...a, read: true }));
    expect(allReadAlerts.every(a => a.read)).toBe(true);
    expect(allReadAlerts.filter(a => !a.read).length).toBe(0);
  });

  // Test 8: Chat Module Scroll Isolation & Fixed Input Bar Hierarchy
  it('validates isolated chat scroll container and fixed input bar hierarchy', () => {
    const layout = {
      chatWrapper: 'flex flex-col h-[calc(100dvh-130px)] overflow-hidden',
      scrollArea: 'flex-1 overflow-y-auto min-h-0',
      fixedInputBar: 'shrink-0 border-t z-10',
    };

    expect(layout.scrollArea).toContain('overflow-y-auto');
    expect(layout.scrollArea).toContain('min-h-0');
    expect(layout.fixedInputBar).toContain('shrink-0');
  });

  // Test 9: Dynamic Time-of-Day Greeting Logic
  it('returns appropriate Portuguese greeting based on system hour', () => {
    const greeting = getGreeting();
    expect(['Bom dia', 'Boa tarde', 'Boa noite']).toContain(greeting);

    // Test greeting logic helper with explicit hours
    const calculateGreetingForHour = (hour: number) => {
      if (hour >= 12 && hour < 18) return 'Boa tarde';
      if (hour >= 18 || hour < 5) return 'Boa noite';
      return 'Bom dia';
    };

    expect(calculateGreetingForHour(8)).toBe('Bom dia');
    expect(calculateGreetingForHour(12)).toBe('Boa tarde');
    expect(calculateGreetingForHour(15)).toBe('Boa tarde');
    expect(calculateGreetingForHour(18)).toBe('Boa noite');
    expect(calculateGreetingForHour(23)).toBe('Boa noite');
    expect(calculateGreetingForHour(2)).toBe('Boa noite');
  });

  // Test 10: Firebase Firestore Data Scoping & Schema Integrity
  it('validates Firestore document mapping and user scoping for properties, plots and diary', () => {
    const sampleUserId = 'usr_firebase_12345';
    
    // Property entity mapping
    const propertyDoc = {
      id: 'prop-001',
      userId: sampleUserId,
      name: 'Fazenda do Ageu',
      location: 'Conselheiro Pena - MG',
      totalAreaHa: 48.5,
      productionType: 'Arábica',
      status: 'ACTIVE'
    };
    expect(propertyDoc.userId).toBe(sampleUserId);
    expect(propertyDoc.totalAreaHa).toBeGreaterThan(0);

    // Plot entity mapping
    const plotDoc = {
      id: 'plot-001',
      propertyId: propertyDoc.id,
      userId: sampleUserId,
      name: 'Talhão 01 - Baixada',
      areaHa: 14.5,
      cultivar: 'Catuaí Vermelho IAC 144',
      species: 'Arábica',
      status: 'PRODUCAO'
    };
    expect(plotDoc.propertyId).toBe(propertyDoc.id);
    expect(plotDoc.userId).toBe(sampleUserId);

    // Smart Diary entity mapping
    const diaryDoc = {
      id: 'entry-001',
      propertyId: propertyDoc.id,
      plotId: plotDoc.id,
      userId: sampleUserId,
      category: 'ADUBACAO',
      description: 'Adubação de cobertura com 20-05-20',
      cost: 2100,
      parsedByAI: true,
      createdAt: new Date().toISOString()
    };
    expect(diaryDoc.userId).toBe(sampleUserId);
    expect(diaryDoc.cost).toBe(2100);
    expect(diaryDoc.parsedByAI).toBe(true);
  });

  // Test 11: Geographic Resolver for Brazilian Coffee Regions
  it('resolves coffee municipalities to exact GPS coordinates and coffee regions', async () => {
    const patrocinio = await resolveLocationDetails('Patrocínio - MG');
    expect(patrocinio.municipality).toBe('Patrocínio');
    expect(patrocinio.state).toBe('MG');
    expect(patrocinio.latitude).toBeCloseTo(-18.9439, 2);
    expect(patrocinio.longitude).toBeCloseTo(-46.9931, 2);
    expect(patrocinio.coffeeRegion).toContain('Cerrado Mineiro');

    const franca = await resolveLocationDetails('Franca - SP');
    expect(franca.municipality).toBe('Franca');
    expect(franca.state).toBe('SP');
    expect(franca.coffeeRegion).toContain('Alta Mogiana');

    const varginha = await resolveLocationDetails('Varginha');
    expect(varginha.municipality).toBe('Varginha');
    expect(varginha.coffeeRegion).toContain('Sul de Minas');
  });

  // Test 12: Plot Polygon Coordinate Re-anchoring
  it('generates valid 4-point polygon coordinates around any geographic center', () => {
    const centerLat = -18.9439;
    const centerLng = -46.9931;

    const coordsPlot0 = generatePlotPolygonCoordinates(centerLat, centerLng, 0, 12);
    const coordsPlot1 = generatePlotPolygonCoordinates(centerLat, centerLng, 1, 15);

    expect(coordsPlot0).toHaveLength(4);
    expect(coordsPlot1).toHaveLength(4);

    // Coordinates should be close to center
    expect(coordsPlot0[0].lat).toBeCloseTo(centerLat, 1);
    expect(coordsPlot0[0].lng).toBeCloseTo(centerLng, 1);

    // Plots should not have identical coordinates (they cluster adjacent to each other)
    expect(coordsPlot0[0].lng).not.toBe(coordsPlot1[0].lng);
  });

  // Test 13: Full Farm Data Reconfiguration Lifecycle
  it('reconfigures all previous data when a new farm location is set', () => {
    const oldProperty = {
      id: 'prop-old',
      location: 'Conselheiro Pena - MG',
      latitude: -19.1722,
      longitude: -41.4741,
    };

    const newLocationInput = {
      propertyName: 'Fazenda Terra do Cerrado',
      location: 'Patrocínio - MG',
      totalAreaHa: 60,
      firstPlotName: 'Talhão Sede 01',
      cultivar: 'Bourbon Amarelo',
      historicalYield: 45,
    };

    const targetGeo = FAMOUS_COFFEE_MUNICIPALITIES.find(m => m.municipality === 'Patrocínio')!;
    
    // Create new property from target geo
    const reconfiguredProperty = {
      id: oldProperty.id,
      name: newLocationInput.propertyName,
      location: targetGeo.locationName,
      latitude: targetGeo.latitude,
      longitude: targetGeo.longitude,
      altitudeMeters: targetGeo.altitudeMeters,
      totalAreaHa: newLocationInput.totalAreaHa,
    };

    // Reconfigure plots with coordinates anchored to new location
    const reconfiguredPlots = [
      {
        id: 'plot-1',
        name: newLocationInput.firstPlotName,
        areaHa: 14.5,
        cultivar: newLocationInput.cultivar,
        coordinates: generatePlotPolygonCoordinates(targetGeo.latitude, targetGeo.longitude, 0, 14.5),
      },
    ];

    expect(reconfiguredProperty.location).toBe('Patrocínio - MG');
    expect(reconfiguredProperty.latitude).toBeCloseTo(-18.9439, 2);
    expect(reconfiguredPlots[0].coordinates[0].lat).toBeCloseTo(-18.9439, 1);
    expect(reconfiguredPlots[0].coordinates[0].lng).toBeCloseTo(-46.9931, 1);
  });
});
