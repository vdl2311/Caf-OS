/**
 * CAFÉ OS — Modal de Reconfiguração de Localização & Propriedade
 * Permite redefinir município, coordenadas, talhões e dados meteorológicos da fazenda
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  MapPin,
  Sparkles,
  CheckCircle2,
  X,
  Compass,
  Sprout,
  RefreshCw,
  Layers,
  CloudSun,
  AlertTriangle
} from 'lucide-react';
import { FAMOUS_COFFEE_MUNICIPALITIES, resolveLocationDetails } from '../lib/geoDatabase';

export interface ReconfigureFarmModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReconfigureFarmModal: React.FC<ReconfigureFarmModalProps> = ({ isOpen, onClose }) => {
  const { property, completeOnboarding, reconfigureFarmLocation } = useFarm();

  const [propertyName, setPropertyName] = useState(property.name || 'Fazenda Recanto do Café');
  const [producerName, setProducerName] = useState(property.ownerName || 'Produtor Rural');
  const [location, setLocation] = useState(property.location || 'Patrocínio - MG');
  const [totalAreaHa, setTotalAreaHa] = useState(property.totalAreaHa || 45);
  const [firstPlotName, setFirstPlotName] = useState('Talhão 01 - Sede');
  const [cultivar, setCultivar] = useState('Catuaí Vermelho IAC 144');
  const [historicalYield, setHistoricalYield] = useState(42);
  const [resetPreviousData, setResetPreviousData] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [successNotice, setSuccessNotice] = useState(false);

  if (!isOpen) return null;

  const handleSelectQuickMunicipality = (muniName: string) => {
    setLocation(muniName);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      if (reconfigureFarmLocation) {
        await reconfigureFarmLocation({
          propertyName,
          producerName,
          location,
          totalAreaHa,
          firstPlotName,
          cultivar,
          historicalYield,
          resetPreviousData,
        });
      } else {
        await completeOnboarding({
          propertyName,
          location,
          totalAreaHa,
          firstPlotName,
          cultivar,
          producerName,
          historicalYield,
          resetPreviousData,
        });
      }

      setSuccessNotice(true);
      setTimeout(() => {
        setSuccessNotice(false);
        onClose();
      }, 1800);
    } catch (err) {
      console.error('Error reconfiguring farm location:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-xl bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-2xl text-stone-100 relative my-8 animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5 pr-8">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-stone-100">Reconfigurar Localização da Fazenda</h2>
            <p className="text-xs text-stone-400">
              Redefina o município para reposicionar o radar meteorológico, mapa de satélite e talhões.
            </p>
          </div>
        </div>

        {successNotice && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Fazenda reconfigurada com sucesso! Dados e coordenadas sincronizados na nuvem.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          {/* Quick Select Coffee Regions */}
          <div>
            <label className="block text-xs font-bold text-stone-300 mb-1.5">
              Polos Cafeeiro Populares (Selecione para preencher rápido)
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto custom-scrollbar p-1 rounded-xl bg-stone-950/60 border border-stone-800">
              {FAMOUS_COFFEE_MUNICIPALITIES.map((item) => (
                <button
                  type="button"
                  key={item.locationName}
                  onClick={() => handleSelectQuickMunicipality(item.locationName)}
                  className={`px-2.5 py-1 rounded-lg font-medium text-[11px] transition-colors cursor-pointer ${
                    location === item.locationName
                      ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                      : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700 hover:text-stone-100'
                  }`}
                >
                  {item.locationName}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block font-bold text-stone-300 mb-1">Nome da Fazenda / Propriedade</label>
              <input
                type="text"
                required
                value={propertyName}
                onChange={(e) => setPropertyName(e.target.value)}
                placeholder="Ex: Fazenda Santa Maria"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-300 mb-1">Nome do Produtor / Proprietário</label>
              <input
                type="text"
                required
                value={producerName}
                onChange={(e) => setProducerName(e.target.value)}
                placeholder="Ex: Ageu Vidal"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-300 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Município e UF</span>
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Patrocínio - MG ou Franca - SP"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-300 mb-1">Área Total da Propriedade (ha)</label>
              <input
                type="number"
                min={1}
                max={50000}
                required
                value={totalAreaHa}
                onChange={(e) => setTotalAreaHa(Number(e.target.value))}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-300 mb-1 flex items-center gap-1">
                <Sprout className="w-3.5 h-3.5 text-emerald-400" />
                <span>Primeiro Talhão Principal</span>
              </label>
              <input
                type="text"
                required
                value={firstPlotName}
                onChange={(e) => setFirstPlotName(e.target.value)}
                placeholder="Ex: Talhão 01 - Sede"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-300 mb-1">Variedade / Cultivar de Café</label>
              <input
                type="text"
                required
                value={cultivar}
                onChange={(e) => setCultivar(e.target.value)}
                placeholder="Ex: Catuaí Vermelho IAC 144"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Reset previous data checkbox */}
          <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-800/50 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={resetPreviousData}
                onChange={(e) => setResetPreviousData(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-amber-500 bg-stone-900 border-stone-700 focus:ring-amber-500"
              />
              <div>
                <span className="font-bold text-amber-300 text-xs">
                  Reconfigurar todos os talhões, radar meteorológico e dados para a nova localidade
                </span>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  Gera novas coordenadas de satélite exatas para o município selecionado e sincroniza a previsão do tempo em tempo real com o Open-Meteo.
                </p>
              </div>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold flex items-center gap-2 shadow-lg shadow-amber-600/20 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Reconfigurando...' : 'Salvar e Reconfigurar Local'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
