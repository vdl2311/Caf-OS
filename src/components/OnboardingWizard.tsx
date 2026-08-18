/**
 * CAFÉ OS — Onboarding Wizard Component
 * Permite configurar a fazenda, localização, primeiro talhão e recalcular todos os dados geográficos
 */

import React, { useState, useEffect } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  Coffee,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MapPin,
  Sprout,
  Compass,
  Layers,
  Thermometer,
  CloudSun
} from 'lucide-react';
import { FAMOUS_COFFEE_MUNICIPALITIES, resolveLocationDetails, CoffeeGeoLocation } from '../lib/geoDatabase';

export const OnboardingWizard: React.FC = () => {
  const { completeOnboarding } = useFarm();
  const [step, setStep] = useState(1);

  const [producerName, setProducerName] = useState('Ageu');
  const [propertyName, setPropertyName] = useState('Fazenda Recanto do Café');
  const [location, setLocation] = useState('Patrocínio - MG');
  const [totalAreaHa, setTotalAreaHa] = useState(48.5);
  const [firstPlotName, setFirstPlotName] = useState('Talhão 01 - Sede');
  const [cultivar, setCultivar] = useState('Catuaí Vermelho IAC 144');
  const [historicalYield, setHistoricalYield] = useState(42);
  const [isFinishing, setIsFinishing] = useState(false);

  const [resolvedGeo, setResolvedGeo] = useState<CoffeeGeoLocation | null>(null);

  // Update resolved geo whenever location changes
  useEffect(() => {
    let isCurrent = true;
    resolveLocationDetails(location).then((geo) => {
      if (isCurrent) setResolvedGeo(geo);
    });
    return () => {
      isCurrent = false;
    };
  }, [location]);

  const handleFinish = async () => {
    setIsFinishing(true);
    try {
      await completeOnboarding({
        propertyName,
        producerName,
        location,
        totalAreaHa,
        firstPlotName,
        cultivar,
        historicalYield,
        resetPreviousData: true,
      });
    } finally {
      setIsFinishing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-lg bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-2xl text-stone-100 relative overflow-hidden my-4">
        {/* Background glow accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Progress indicator */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-600 flex items-center justify-center text-stone-950 font-black">
              <Coffee className="w-4 h-4" />
            </div>
            <span className="font-bold text-amber-200 text-sm tracking-tight">CAFÉ OS • RADAR IA</span>
          </div>
          <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
            Etapa {step} de 4
          </span>
        </div>

        {/* Step 1: Identificação */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-stone-100">Bem-vindo ao CAFÉ OS</h2>
              <p className="text-xs text-stone-400">
                Configure o cérebro digital da sua fazenda. Todos os dados serão calibrados para o seu microclima e localização.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Seu Nome / Produtor Rural</label>
                <input
                  type="text"
                  value={producerName}
                  onChange={(e) => setProducerName(e.target.value)}
                  placeholder="Ex: Ageu Vidal"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Nome da Propriedade / Fazenda</label>
                <input
                  type="text"
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  placeholder="Ex: Fazenda Recanto Verde"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full mt-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer shadow-lg shadow-amber-600/20"
            >
              <span>Continuar para Localização</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Localização & Região Cafeeira */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-stone-100">Localização da Fazenda</h2>
              <p className="text-xs text-stone-400">
                A IA recalcula o radar meteorológico, satélite Sentinel-2 e risco hídrico para as coordenadas exatas.
              </p>
            </div>

            {/* Quick Municipalities Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-300">
                Escolha rápida de Polo Cafeeiro:
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto custom-scrollbar p-1 rounded-xl bg-stone-950/60 border border-stone-800">
                {FAMOUS_COFFEE_MUNICIPALITIES.slice(0, 10).map((muni) => (
                  <button
                    type="button"
                    key={muni.locationName}
                    onClick={() => setLocation(muni.locationName)}
                    className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                      location === muni.locationName
                        ? 'bg-amber-500 text-stone-950 font-bold'
                        : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                    }`}
                  >
                    {muni.locationName}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Município e Estado</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ex: Patrocínio - MG ou Franca - SP"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-medium"
                  />
                </div>
              </div>

              {/* Geo Resolver live info */}
              {resolvedGeo && (
                <div className="p-3 rounded-xl bg-stone-950 border border-amber-500/30 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <span className="font-bold text-amber-300">{resolvedGeo.coffeeRegion}</span>
                      <div className="text-stone-400 font-mono">
                        Lat: {resolvedGeo.latitude} • Lng: {resolvedGeo.longitude} • Alt: {resolvedGeo.altitudeMeters}m
                      </div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 font-bold border border-emerald-800/60">
                    GPS OK
                  </span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Área Total da Propriedade (Hectares)</label>
                <input
                  type="number"
                  min={1}
                  max={50000}
                  value={totalAreaHa}
                  onChange={(e) => setTotalAreaHa(Number(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 bg-stone-800 text-stone-300 font-bold py-2.5 rounded-xl text-xs hover:bg-stone-750 transition-colors"
              >
                Voltar
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-2/3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer shadow-lg shadow-amber-600/20"
              >
                <span>Avançar para Talhão</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Primeiro Talhão */}
        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-stone-100">Criar Primeiro Talhão</h2>
              <p className="text-xs text-stone-400">
                Defina o primeiro lote de café para estruturação de custos, produtividade e mapa NDVI.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Nome do Talhão</label>
                <input
                  type="text"
                  value={firstPlotName}
                  onChange={(e) => setFirstPlotName(e.target.value)}
                  placeholder="Ex: Talhão 01 - Sede"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Cultivar / Variedade de Café</label>
                <div className="relative">
                  <Sprout className="w-4 h-4 text-emerald-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={cultivar}
                    onChange={(e) => setCultivar(e.target.value)}
                    placeholder="Ex: Catuaí Vermelho IAC 144 ou Bourbon Amarelo"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Produtividade Histórica Estimada (sacas/ha)</label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={historicalYield}
                  onChange={(e) => setHistoricalYield(Number(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-medium"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setStep(2)}
                className="w-1/3 bg-stone-800 text-stone-300 font-bold py-2.5 rounded-xl text-xs hover:bg-stone-750 transition-colors"
              >
                Voltar
              </button>
              <button
                onClick={() => setStep(4)}
                className="w-2/3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer shadow-lg shadow-amber-600/20"
              >
                <span>Reconfigurar Dados</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Resumo & Confirmação */}
        {step === 4 && (
          <div className="space-y-4 text-center py-2 animate-fadeIn">
            <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto ring-8 ring-amber-500/10">
              <Sparkles className="w-7 h-7 animate-pulse" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xl font-black text-amber-100">Pronto para inicializar seu CAFÉ OS!</h2>
              <p className="text-xs text-stone-300 max-w-sm mx-auto">
                A fazenda <strong className="text-amber-300">{propertyName}</strong> ({totalAreaHa} ha) será configurada em <strong className="text-amber-300">{location}</strong>.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 text-left text-xs space-y-2">
              <div className="flex justify-between items-center text-stone-400">
                <span>Polo Regional:</span>
                <strong className="text-stone-200">{resolvedGeo?.coffeeRegion || location}</strong>
              </div>
              <div className="flex justify-between items-center text-stone-400">
                <span>Coordenadas GPS:</span>
                <strong className="text-amber-400 font-mono">{resolvedGeo?.latitude} / {resolvedGeo?.longitude}</strong>
              </div>
              <div className="flex justify-between items-center text-stone-400">
                <span>Talhão Base:</span>
                <strong className="text-stone-200">{firstPlotName} ({cultivar})</strong>
              </div>
              <div className="flex justify-between items-center text-stone-400">
                <span>Dados Anteriores:</span>
                <strong className="text-emerald-400">Reconfiguração e Calibração Total</strong>
              </div>
            </div>

            <button
              onClick={handleFinish}
              disabled={isFinishing}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold py-3.5 rounded-xl shadow-xl shadow-amber-600/30 text-xs transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isFinishing ? 'Reconfigurando fazenda...' : 'Acessar Painel Central da Fazenda'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
