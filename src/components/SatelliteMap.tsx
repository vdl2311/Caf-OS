import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Plot } from '../types';
import { Layers, Eye, RefreshCw, Sparkles, MapPin, Compass, AlertCircle, CheckCircle2 } from 'lucide-react';
import { generatePlotPolygonCoordinates } from '../lib/geoDatabase';

export interface SatelliteMapProps {
  plots: Plot[];
  selectedPlotId: string | null;
  onSelectPlot: (plotId: string) => void;
  spectralIndex: 'NDVI' | 'NDRE' | 'NDWI' | 'EVI';
  layerMode: 'SATELLITE' | 'NDVI_HEATMAP' | 'MAP_VECTOR';
  ndviOpacity: number;
  satelliteData: any;
  onRefreshSatellite: () => void;
  isLoadingSatellite: boolean;
  propertyCenter?: { lat: number; lng: number };
}

export const SatelliteMap: React.FC<SatelliteMapProps> = ({
  plots,
  selectedPlotId,
  onSelectPlot,
  spectralIndex,
  layerMode,
  ndviOpacity,
  satelliteData,
  onRefreshSatellite,
  isLoadingSatellite,
  propertyCenter,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const polygonsLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // Dynamic center coordinates from property or primary plot
  const defaultCenter: [number, number] = [
    propertyCenter?.lat || plots[0]?.coordinates?.[0]?.lat || -18.9439,
    propertyCenter?.lng || plots[0]?.coordinates?.[0]?.lng || -46.9931,
  ];

  // Colors for NDVI False Color Spectrum
  const getNdviColor = (ndviVal: number) => {
    if (ndviVal >= 0.75) return '#10b981'; // Emerald/Deep Green - High Vigor
    if (ndviVal >= 0.65) return '#84cc16'; // Light Green
    if (ndviVal >= 0.50) return '#eab308'; // Yellow - Moderate
    if (ndviVal >= 0.35) return '#f97316'; // Orange - Stress
    return '#ef4444'; // Red - Severe stress
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: 15,
        zoomControl: false,
      });

      L.control.zoom({ position: 'topright' }).addTo(map);

      // Create Layer Group for Plot Polygons
      const polygonGroup = L.layerGroup().addTo(map);
      polygonsLayerGroupRef.current = polygonGroup;

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Center change effect
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const targetLat = propertyCenter?.lat || plots[0]?.coordinates?.[0]?.lat;
    const targetLng = propertyCenter?.lng || plots[0]?.coordinates?.[0]?.lng;
    if (targetLat && targetLng) {
      map.setView([targetLat, targetLng], 15);
    }
  }, [propertyCenter?.lat, propertyCenter?.lng]);

  // Update Base Tile Layer based on layerMode
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    let tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    let attribution = '&copy; Esri World Imagery / Sentinel-2 Copernicus';

    if (layerMode === 'MAP_VECTOR') {
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{y}/{x}.png';
      attribution = '&copy; OpenStreetMap contributors';
    }

    const newTileLayer = L.tileLayer(tileUrl, {
      maxZoom: 19,
      attribution,
    });

    newTileLayer.addTo(map);
    tileLayerRef.current = newTileLayer;
  }, [layerMode]);

  // Render Polygons and NDVI Heatmap overlays
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = polygonsLayerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const bounds: L.LatLngBoundsExpression = [];

    plots.forEach((plot, index) => {
      let coords: [number, number][] = [];

      if (plot.coordinates && plot.coordinates.length >= 3) {
        coords = plot.coordinates.map((pt) => [pt.lat, pt.lng]);
      } else {
        const centerLat = propertyCenter?.lat || -18.9439;
        const centerLng = propertyCenter?.lng || -46.9931;
        const generated = generatePlotPolygonCoordinates(centerLat, centerLng, index, plot.areaHa || 10);
        coords = generated.map((pt) => [pt.lat, pt.lng]);
      }

      coords.forEach((c) => bounds.push(c));

      const isSelected = selectedPlotId === plot.id;
      const val = satelliteData?.primaryValue || (isSelected ? 0.79 : 0.72 - index * 0.05);

      const color = layerMode === 'NDVI_HEATMAP' ? getNdviColor(val) : isSelected ? '#f59e0b' : '#10b981';
      const fillOpacity = layerMode === 'NDVI_HEATMAP' ? ndviOpacity : isSelected ? 0.45 : 0.25;

      const polygon = L.polygon(coords, {
        color: isSelected ? '#f59e0b' : color,
        weight: isSelected ? 4 : 2,
        fillColor: color,
        fillOpacity,
      });

      // Bind Popup with Satellite Analytics
      const popupContent = `
        <div style="font-family: system-ui, sans-serif; color: #1c1917; padding: 4px;">
          <div style="display: flex; items-center; justify-content: space-between; gap: 8px; margin-bottom: 4px;">
            <strong style="font-size: 14px; font-weight: 800; color: #78350f;">${plot.name}</strong>
            <span style="font-size: 10px; background: #fef3c7; color: #92400e; padding: 2px 6px; border-radius: 4px; font-weight: 700;">${plot.cultivar}</span>
          </div>
          <p style="font-size: 11px; margin: 0 0 8px 0; color: #57534e;">Área: <strong>${plot.areaHa} ha</strong> • ${plot.species}</p>
          <div style="background: #f5f5f4; border-radius: 8px; padding: 6px; font-size: 11px;">
            <div style="display: flex; justify-content: space-between;"><span>NDVI Atual:</span> <strong style="color: #059669;">${val.toFixed(2)}</strong></div>
            <div style="display: flex; justify-content: space-between; margin-top: 2px;"><span>Status de Vigor:</span> <strong>${val >= 0.7 ? 'Excelente' : 'Atenção'}</strong></div>
          </div>
        </div>
      `;

      polygon.bindPopup(popupContent);

      polygon.on('click', () => {
        onSelectPlot(plot.id);
      });

      group.addLayer(polygon);
    });

    if (bounds.length > 0 && map) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [plots, selectedPlotId, layerMode, ndviOpacity, satelliteData, propertyCenter]);

  return (
    <div className="relative w-full h-[450px] sm:h-[500px] rounded-2xl border border-stone-800 overflow-hidden shadow-2xl bg-stone-950">
      {/* Leaflet Container */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Top Floating Control Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Connection Status Badge */}
        <div className="pointer-events-auto bg-stone-900/95 backdrop-blur border border-stone-800/90 rounded-2xl px-3 py-1.5 shadow-xl flex items-center gap-2 text-xs">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-extrabold text-stone-100 text-sm">
            Sentinel-2A / Copernicus
          </span>
          <span className="hidden sm:inline text-xs text-stone-400 font-mono">
            • Passagem: {satelliteData?.lastPassDate || 'Recente'}
          </span>
        </div>

        {/* Rescan Satellite Button */}
        <button
          onClick={onRefreshSatellite}
          disabled={isLoadingSatellite}
          className="pointer-events-auto px-3.5 py-1.5 rounded-2xl bg-stone-900/95 hover:bg-stone-850 border border-stone-800/90 text-stone-200 text-xs font-bold flex items-center gap-2 shadow-xl transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isLoadingSatellite ? 'animate-spin' : ''}`} />
          <span>{isLoadingSatellite ? 'Processando Imagem...' : 'Atualizar Varredura'}</span>
        </button>
      </div>

      {/* Bottom Floating Legend */}
      <div className="absolute bottom-3 left-3 z-10 pointer-events-auto bg-stone-900/95 backdrop-blur border border-stone-800/90 rounded-2xl p-2.5 shadow-2xl text-[11px] space-y-1.5 max-w-[280px]">
        <div className="font-bold text-stone-200 flex items-center justify-between">
          <span>Escala de Vigor Espectral ({spectralIndex})</span>
          <span className="font-mono text-amber-400 font-extrabold">0.0 - 1.0</span>
        </div>
        <div className="h-2 w-full rounded-full bg-gradient-to-r from-red-600 via-yellow-500 to-emerald-500 shadow-inner" />
        <div className="flex justify-between text-stone-400 text-[10px]">
          <span>Estresse Severo</span>
          <span>Médio</span>
          <span className="text-emerald-400 font-bold">Alta Biomassa</span>
        </div>
      </div>
    </div>
  );
};
