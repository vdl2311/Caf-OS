/**
 * CAFÉ OS — Radar Climático & Fitossanitário
 */

import React from 'react';
import { useFarm } from '../context/FarmContext';
import {
  CloudSun,
  Droplets,
  Wind,
  Bug,
  AlertTriangle,
  CloudRain,
  Thermometer,
  MapPin,
  RefreshCw,
  Compass,
} from 'lucide-react';

export const WeatherPestModule: React.FC = () => {
  const { weather, pestEvents, property, setIsReconfigureModalOpen } = useFarm();

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="weather-pest-module-root">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>Estação Telemétrica: {property.location} ({property.altitudeMeters || 850}m)</span>
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-100">Radar Climático & Fitossanitário</h1>
          <p className="text-sm text-stone-400 mt-0.5">
            Monitoramento de umidade foliar, evapotranspiração e modelos preditivos para ferrugem e bicho-mineiro.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsReconfigureModalOpen(true)}
            className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-750 border border-stone-700 text-stone-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Alterar local da estação"
          >
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Mudar Local</span>
          </button>
          <div className="px-3.5 py-2 rounded-xl bg-blue-950/80 border border-blue-800 text-blue-200 text-xs font-bold flex items-center gap-2 shadow-sm">
            <Droplets className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Risco Hídrico: <strong className="text-amber-400 font-extrabold">{weather.waterRisk}</strong></span>
          </div>
        </div>
      </div>

      {/* Weather Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg text-xs space-y-1.5 card-hover-fx">
          <span className="text-stone-400 flex items-center gap-1.5 font-medium">
            <Thermometer className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Temperatura</span>
          </span>
          <div className="text-2xl sm:text-3xl font-black text-stone-100">{weather.tempC}°C</div>
          <span className="text-xs text-stone-400 block font-medium">Min {weather.tempMinC}°C • Max {weather.tempMaxC}°C</span>
        </div>

        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg text-xs space-y-1.5 card-hover-fx">
          <span className="text-stone-400 flex items-center gap-1.5 font-medium">
            <Droplets className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Umidade Relativa</span>
          </span>
          <div className="text-2xl sm:text-3xl font-black text-blue-400">{weather.humidityPct}%</div>
          <span className="text-xs text-stone-400 block font-medium">Ponto de Orvalho Ideal</span>
        </div>

        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg text-xs space-y-1.5 card-hover-fx">
          <span className="text-stone-400 flex items-center gap-1.5 font-medium">
            <CloudRain className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Chuva 7 Dias</span>
          </span>
          <div className="text-2xl sm:text-3xl font-black text-cyan-400">{weather.rainMm7Days} mm</div>
          <span className="text-xs text-stone-400 block font-medium">Acumulado na Estação</span>
        </div>

        <div className="p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-lg text-xs space-y-1.5 card-hover-fx">
          <span className="text-stone-400 flex items-center gap-1.5 font-medium">
            <Wind className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Evapotranspiração</span>
          </span>
          <div className="text-2xl sm:text-3xl font-black text-purple-400">{weather.evapotranspirationMmDay} mm/dia</div>
          <span className="text-xs text-stone-400 block font-medium">Demanda hídrica diária</span>
        </div>
      </div>

      {/* 7-Day Forecast Row */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
        <h2 className="font-bold text-stone-100 text-sm flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-amber-400" />
          <span>Previsão do Tempo para 7 Dias — {property.location}</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs">
          {weather.forecast7Days.map((day) => (
            <div key={day.date} className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 text-center space-y-2 card-hover-fx">
              <div className="font-bold text-stone-200">{day.dayName}</div>
              <div className="text-xs text-stone-400 font-mono">{day.date}</div>

              <div className="py-2 my-1 border-y border-stone-800/80">
                <div className="font-extrabold text-amber-400 text-sm">{day.tempMax}°C</div>
                <div className="text-stone-400 text-xs font-medium">{day.tempMin}°C</div>
              </div>

              <div className="text-xs text-blue-400 font-bold">
                {day.rainMm > 0 ? `🌧️ ${day.rainMm}mm` : '☀️ Ensolarado'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RADAR FITOSSANITÁRIO */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-stone-800/80 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-500/15 text-red-400">
              <Bug className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-stone-100 text-sm">Radar Fitossanitário Integrado</h2>
              <p className="text-xs text-stone-400">Modelagem estatística cruzando microclima e histórico dos talhões de {property.name}.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pestEvents.map((evt) => (
            <div
              key={evt.id}
              className={`p-4 rounded-2xl border transition-all ${
                evt.riskLevel === 'CRITICO'
                  ? 'bg-red-950/20 border-red-800/60'
                  : evt.riskLevel === 'ALTO'
                  ? 'bg-amber-950/20 border-amber-800/60'
                  : 'bg-stone-950 border-stone-800'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-100 text-sm">{evt.pestType}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        evt.riskLevel === 'CRITICO'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : evt.riskLevel === 'ALTO'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                      }`}
                    >
                      {evt.riskLevel}
                    </span>
                  </div>
                  <div className="text-xs text-stone-400">
                    Alvo: <strong className="text-stone-300">{evt.plotName}</strong> • Incidência:{' '}
                    <strong className="text-amber-400">{evt.affectedAreaPct}%</strong>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-stone-500 font-mono">{evt.updatedAt}</span>
                </div>
              </div>

              <p className="text-xs text-stone-300 mt-3 bg-stone-900/60 p-2.5 rounded-xl border border-stone-800/60">
                {evt.actionRecommendation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
