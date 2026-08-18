/**
 * CAFÉ OS — Radar Café IA
 * Brazilian Coffee Regions & Microclimates Geographic Database
 * Provides instant offline geocoding + Open-Meteo online geocoding fallback
 */

export interface CoffeeGeoLocation {
  municipality: string;
  state: string;
  locationName: string;
  latitude: number;
  longitude: number;
  altitudeMeters: number;
  coffeeRegion: string;
  predominantSpecies: 'Arábica' | 'Conilon' | 'Misto';
  averageAnnualRainMm: number;
}

export const FAMOUS_COFFEE_MUNICIPALITIES: CoffeeGeoLocation[] = [
  {
    municipality: 'Conselheiro Pena',
    state: 'MG',
    locationName: 'Conselheiro Pena - MG',
    latitude: -19.1722,
    longitude: -41.4741,
    altitudeMeters: 420,
    coffeeRegion: 'Vale do Rio Doce / Leste de Minas',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1150,
  },
  {
    municipality: 'Patrocínio',
    state: 'MG',
    locationName: 'Patrocínio - MG',
    latitude: -18.9439,
    longitude: -46.9931,
    altitudeMeters: 980,
    coffeeRegion: 'Cerrado Mineiro (DO)',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1550,
  },
  {
    municipality: 'Varginha',
    state: 'MG',
    locationName: 'Varginha - MG',
    latitude: -21.5514,
    longitude: -45.4303,
    altitudeMeters: 950,
    coffeeRegion: 'Sul de Minas',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1450,
  },
  {
    municipality: 'Guaxupé',
    state: 'MG',
    locationName: 'Guaxupé - MG',
    latitude: -21.3056,
    longitude: -46.7125,
    altitudeMeters: 825,
    coffeeRegion: 'Sudoeste de Minas / Cooxupé',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1400,
  },
  {
    municipality: 'Manhuaçu',
    state: 'MG',
    locationName: 'Manhuaçu - MG',
    latitude: -20.2581,
    longitude: -42.0336,
    altitudeMeters: 780,
    coffeeRegion: 'Matas de Minas',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1350,
  },
  {
    municipality: 'Carmo de Minas',
    state: 'MG',
    locationName: 'Carmo de Minas - MG',
    latitude: -22.1228,
    longitude: -45.1319,
    altitudeMeters: 1050,
    coffeeRegion: 'Mantiqueira de Minas (DO)',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1600,
  },
  {
    municipality: 'Franca',
    state: 'SP',
    locationName: 'Franca - SP',
    latitude: -20.5386,
    longitude: -47.4008,
    altitudeMeters: 1040,
    coffeeRegion: 'Alta Mogiana Paulista',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1500,
  },
  {
    municipality: 'Linhares',
    state: 'ES',
    locationName: 'Linhares - ES',
    latitude: -19.3911,
    longitude: -40.0722,
    altitudeMeters: 33,
    coffeeRegion: 'Norte Capixaba / Conilon',
    predominantSpecies: 'Conilon',
    averageAnnualRainMm: 1200,
  },
  {
    municipality: 'Venda Nova do Imigrante',
    state: 'ES',
    locationName: 'Venda Nova do Imigrante - ES',
    latitude: -20.3275,
    longitude: -41.1344,
    altitudeMeters: 850,
    coffeeRegion: 'Montanhas do Espírito Santo (DO)',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1450,
  },
  {
    municipality: 'Araguari',
    state: 'MG',
    locationName: 'Araguari - MG',
    latitude: -18.6481,
    longitude: -48.1872,
    altitudeMeters: 940,
    coffeeRegion: 'Cerrado Mineiro',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1500,
  },
  {
    municipality: 'Alfenas',
    state: 'MG',
    locationName: 'Alfenas - MG',
    latitude: -21.4258,
    longitude: -45.9461,
    altitudeMeters: 880,
    coffeeRegion: 'Sul de Minas',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1420,
  },
  {
    municipality: 'São Sebastião do Paraíso',
    state: 'MG',
    locationName: 'São Sebastião do Paraíso - MG',
    latitude: -20.9208,
    longitude: -46.9914,
    altitudeMeters: 990,
    coffeeRegion: 'Sudoeste de Minas / Alta Mogiana',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1450,
  },
  {
    municipality: 'Barra do Choça',
    state: 'BA',
    locationName: 'Barra do Choça - BA',
    latitude: -14.8631,
    longitude: -40.5794,
    altitudeMeters: 890,
    coffeeRegion: 'Planalto da Conquista / Bahia',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 950,
  },
  {
    municipality: 'Piatã',
    state: 'BA',
    locationName: 'Piatã - BA',
    latitude: -13.1517,
    longitude: -41.7708,
    altitudeMeters: 1280,
    coffeeRegion: 'Chapada Diamantina',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1100,
  },
  {
    municipality: 'Pinheiros',
    state: 'ES',
    locationName: 'Pinheiros - ES',
    latitude: -18.4239,
    longitude: -40.2144,
    altitudeMeters: 110,
    coffeeRegion: 'Extremo Norte Capixaba',
    predominantSpecies: 'Conilon',
    averageAnnualRainMm: 1150,
  },
  {
    municipality: 'Caconde',
    state: 'SP',
    locationName: 'Caconde - SP',
    latitude: -21.5283,
    longitude: -46.6439,
    altitudeMeters: 960,
    coffeeRegion: 'Mogiana Paulista / Média Mogiana',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1480,
  },
  {
    municipality: 'Santo Antônio do Amparo',
    state: 'MG',
    locationName: 'Santo Antônio do Amparo - MG',
    latitude: -20.9464,
    longitude: -44.9208,
    altitudeMeters: 1010,
    coffeeRegion: 'Campo das Vertentes (DO)',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1400,
  },
];

/**
 * Resolves location string to geographical coordinates and coffee region details
 */
export async function resolveLocationDetails(locationInput: string): Promise<CoffeeGeoLocation> {
  const normalized = locationInput.toLowerCase().trim();

  // 1. Check local preloaded database
  const match = FAMOUS_COFFEE_MUNICIPALITIES.find((item) => {
    const loc = item.locationName.toLowerCase();
    const muni = item.municipality.toLowerCase();
    return normalized.includes(muni) || loc.includes(normalized) || normalized.includes(loc);
  });

  if (match) {
    return { ...match };
  }

  // 2. Online Geocoding via Open-Meteo Geocoding API if available
  try {
    const cleanSearch = locationInput.replace(/[-–,]/g, ' ').replace(/\s+/g, ' ').trim();
    const query = encodeURIComponent(`${cleanSearch} Brazil`);
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=1&language=pt&format=json`);
    if (res.ok) {
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        const top = data.results[0];
        const stateCode = top.admin1_code || top.admin1?.substring(0, 2)?.toUpperCase() || 'BR';
        return {
          municipality: top.name,
          state: stateCode,
          locationName: `${top.name} - ${stateCode}`,
          latitude: Number(top.latitude.toFixed(4)),
          longitude: Number(top.longitude.toFixed(4)),
          altitudeMeters: top.elevation ? Math.round(top.elevation) : 850,
          coffeeRegion: `${top.name} (${stateCode})`,
          predominantSpecies: 'Arábica',
          averageAnnualRainMm: 1350,
        };
      }
    }
  } catch (err) {
    console.warn('Geocoding API search fallback failed:', err);
  }

  // 3. Fallback default
  return {
    municipality: locationInput.split('-')[0]?.trim() || locationInput,
    state: locationInput.split('-')[1]?.trim() || 'MG',
    locationName: locationInput,
    latitude: -19.1722,
    longitude: -41.4741,
    altitudeMeters: 750,
    coffeeRegion: 'Região Cafeeira Nacional',
    predominantSpecies: 'Arábica',
    averageAnnualRainMm: 1350,
  };
}

/**
 * Generates structured polygon coordinates surrounding a center latitude/longitude
 * for newly configured farm plots so they immediately appear properly on Leaflet maps & Sentinel satellite view.
 */
export function generatePlotPolygonCoordinates(
  centerLat: number,
  centerLng: number,
  index: number = 0,
  areaHa: number = 10
): { lat: number; lng: number }[] {
  // Approximate conversion: 1 degree lat ≈ 111 km, 0.001 deg ≈ 111 m
  // 10 ha ≈ 316m x 316m (approx 0.003 deg offset)
  const offsetScale = Math.sqrt(areaHa / 10) * 0.0028;
  
  // Arrange plots in a cluster grid around the farm center
  const row = Math.floor(index / 2);
  const col = index % 2;

  const latOffset = (row * offsetScale * 1.35) - 0.002;
  const lngOffset = (col * offsetScale * 1.35) - 0.002;

  const p1 = { lat: Number((centerLat + latOffset).toFixed(5)), lng: Number((centerLng + lngOffset).toFixed(5)) };
  const p2 = { lat: Number((centerLat + latOffset).toFixed(5)), lng: Number((centerLng + lngOffset + offsetScale).toFixed(5)) };
  const p3 = { lat: Number((centerLat + latOffset + offsetScale).toFixed(5)), lng: Number((centerLng + lngOffset + offsetScale).toFixed(5)) };
  const p4 = { lat: Number((centerLat + latOffset + offsetScale).toFixed(5)), lng: Number((centerLng + lngOffset).toFixed(5)) };

  return [p1, p2, p3, p4];
}
