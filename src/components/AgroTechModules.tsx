/**
 * CAFÉ OS — Módulos Especializados AgTech
 * Solo, Adubação, Irrigação, Satélite, Colheita, Qualidade, Estoque, Mão de Obra, Máquinas & Comercial
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  Layers,
  Sprout,
  Satellite,
  Award,
  Truck,
  LineChart,
  DollarSign,
} from 'lucide-react';

interface AgroTechModulesProps {
  moduleKey: string;
}

export const AgroTechModules: React.FC<AgroTechModulesProps> = ({ moduleKey }) => {
  const {
    plots,
    soilAnalyses,
    inventory,
    machines,
    qualityRecords,
    postHarvestLogs,
    marketQuote,
  } = useFarm();

  const [simulatedPrice, setSimulatedPrice] = useState<number>(1350);

  // 1. SOLO & ADUBAÇÃO
  if (moduleKey === 'solo' || moduleKey === 'adubacao') {
    const soil = soilAnalyses?.[0];
    return (
      <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-lg">
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-100 flex items-center gap-2.5">
            <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
            <span>Análise de Solo & Plano de Adubação</span>
          </h1>
          <p className="text-sm text-stone-400 mt-1">
            Mapeamento de fertilidade por pH, V%, Fósforo, Potássio e Matéria Orgânica.
          </p>
        </div>

        {soil && (
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3 flex-wrap gap-2">
              <span className="font-bold text-stone-200 text-sm">Laudo Laboratorial - {soil.plotName}</span>
              <span className="text-xs sm:text-sm text-stone-400 font-medium">Data: {soil.date}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800">
                <span className="text-stone-400 font-medium text-xs">pH em CaCl2</span>
                <div className="text-xl sm:text-2xl font-extrabold text-amber-400 mt-1">{soil.ph}</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800">
                <span className="text-stone-400 font-medium text-xs">Saturação Bases (V%)</span>
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 mt-1">{soil.vPercentage}%</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800">
                <span className="text-stone-400 font-medium text-xs">Fósforo P (mg/dm³)</span>
                <div className="text-xl sm:text-2xl font-extrabold text-stone-100 mt-1">{soil.phosphorusP}</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800">
                <span className="text-stone-400 font-medium text-xs">Potássio K (mg/dm³)</span>
                <div className="text-xl sm:text-2xl font-extrabold text-stone-100 mt-1">{soil.potassiumK}</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/60 text-xs sm:text-sm text-stone-300 space-y-1.5 leading-relaxed">
              <div className="font-bold text-amber-400 flex items-center gap-2 text-xs sm:text-sm">
                <Sprout className="w-4 h-4" />
                <span>Interpretação da Café IA</span>
              </div>
              <p>{soil.aiInterpretation}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. ÁGUA / IRRIGAÇÃO & SATÉLITE / DRONES
  if (moduleKey === 'irrigacao' || moduleKey === 'satelite' || moduleKey === 'drones') {
    return (
      <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-lg">
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-100 flex items-center gap-2.5">
            <Satellite className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
            <span>Índice Vegetativo NDVI & Mapeamento por Satélite</span>
          </h1>
          <p className="text-sm text-stone-400 mt-1">
            Monitoramento de biomassa e estresse hídrico dos talhões em tempo real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {plots.map((p) => (
            <div key={p.id} className="p-4 sm:p-5 rounded-3xl bg-stone-900 border border-stone-800 space-y-3 text-sm card-hover-fx">
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-100 text-sm">{p.name}</span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold text-xs">
                  NDVI 0.82 (Vigor Excelente)
                </span>
              </div>

              <div className="w-full h-28 sm:h-32 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/40 via-amber-900/20 to-emerald-900/40" />
                <span className="relative z-10 text-stone-300 font-bold text-xs sm:text-sm">Mapa de Vigor Foliar {p.name}</span>
              </div>

              <div className="flex justify-between text-stone-400 text-xs sm:text-sm border-t border-stone-800 pt-2.5">
                <span>Irrigação: <strong className="text-stone-200">{p.irrigationType}</strong></span>
                <span>Último Voo: Hoje</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. PREVISÃO DE SAFRA, COLHEITA, PÓS-COLHEITA & QUALIDADE DO CAFÉ
  if (moduleKey === 'previsao' || moduleKey === 'colheita' || moduleKey === 'poscolheita' || moduleKey === 'qualidade') {
    const qual = qualityRecords?.[0];
    const post = postHarvestLogs?.[0];

    return (
      <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-lg">
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-100 flex items-center gap-2.5">
            <Award className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
            <span>Colheita, Pós-Colheita & Classificação SCA</span>
          </h1>
          <p className="text-sm text-stone-400 mt-1">
            Rastreabilidade dos lotes de café, umidade do terreiro e pontuação de bebida especial.
          </p>
        </div>

        {qual && (
          <div className="p-4 sm:p-6 rounded-3xl bg-stone-900 border border-stone-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div>
                <span className="font-extrabold text-amber-400 text-sm sm:text-base">{qual.lotNumber}</span>
                <div className="text-xs sm:text-sm text-stone-400 mt-0.5">Classificação Física & Sensorial</div>
              </div>
              <div className="text-right">
                <span className="text-xl sm:text-2xl font-black text-amber-400">{qual.scaScore} SCA</span>
                <div className="text-xs text-emerald-400 font-bold uppercase">{qual.drinkType}</div>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800 text-xs sm:text-sm text-stone-300 space-y-1.5">
              <span className="font-bold text-stone-200">Perfil Sensorial da Xícara:</span>
              <p className="leading-relaxed">{qual.cupProfile}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800">
                <span className="text-stone-400">Classificação Peneira</span>
                <div className="font-bold text-stone-200 mt-0.5">{qual.screenClassification}</div>
              </div>

              {post && (
                <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400">Teor de Umidade no Terreiro</span>
                  <div className="font-bold text-emerald-400 mt-0.5">{post.moisturePct}% (Ideal)</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 4. ESTOQUE, MÃO DE OBRA, MÁQUINAS
  if (moduleKey === 'estoque' || moduleKey === 'maodeobra' || moduleKey === 'maquinas') {
    return (
      <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-lg">
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-100 flex items-center gap-2.5">
            <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
            <span>Recursos, Frota & Almoxarifado</span>
          </h1>
          <p className="text-sm text-stone-400 mt-1">
            Controle de insumos, horímetro dos tratores e equipes de eito.
          </p>
        </div>

        {/* Machinery */}
        <div className="space-y-3">
          <h2 className="font-bold text-stone-200 text-sm">Máquinas & Equipamentos ({machines.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            {machines.map((m) => (
              <div key={m.id} className="p-3.5 sm:p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-1.5 card-hover-fx">
                <div className="font-bold text-stone-100 text-sm">{m.name}</div>
                <div className="text-stone-400">Horímetro: <strong className="text-stone-200">{m.hourMeter} h</strong></div>
                <div className="text-stone-400">Próxima Manutenção: <strong className="text-amber-400">{m.nextMaintenanceHour} h</strong></div>
                <span className="inline-block px-2 py-0.5 rounded-md bg-stone-950 text-stone-300 border border-stone-800 text-[11px] uppercase font-bold">
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory */}
        <div className="space-y-3 pt-2 border-t border-stone-800">
          <h2 className="font-bold text-stone-200 text-sm">Almoxarifado & Defensivos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            {inventory.map((inv) => (
              <div key={inv.id} className="p-3.5 sm:p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-between card-hover-fx">
                <div>
                  <div className="font-bold text-stone-100 text-sm">{inv.name}</div>
                  <div className="text-stone-400 text-xs mt-0.5">{inv.category} • R$ {inv.unitCost} / un</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-amber-400 text-sm">{inv.quantity} {inv.unit}</div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase">{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. INTELIGÊNCIA COMERCIAL & SIMULADOR DE VENDA
  if (moduleKey === 'comercial') {
    const marginWithSimulation = ((simulatedPrice - 680) / simulatedPrice) * 100;

    return (
      <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-lg">
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-100 flex items-center gap-2.5">
            <LineChart className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            <span>Inteligência Comercial & Simulador de Vendas</span>
          </h1>
          <p className="text-sm text-stone-400 mt-1">
            Cotação da saca de café nos mercados CEPEA, B3 e simulador de margem líquida.
          </p>
        </div>

        {/* Quotes Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-xl space-y-2 card-hover-fx">
            <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Café Arábica Tipo 6 (CEPEA / Conselheiro Pena)</span>
            <div className="text-2xl sm:text-3xl font-black text-amber-400">
              R$ {marketQuote.arabicaType6Brl.toLocaleString('pt-BR')} <span className={`text-xs font-bold ${marketQuote.changePct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{marketQuote.changePct > 0 ? '+' : ''}{marketQuote.changePct}%</span>
            </div>
            <p className="text-xs text-stone-400">Atualizado: {new Date(marketQuote.date).toLocaleDateString('pt-BR')} ({marketQuote.source})</p>
          </div>

          <div className="p-4 sm:p-5 rounded-3xl bg-stone-900 border border-stone-800 shadow-xl space-y-2 card-hover-fx">
            <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Café Conilon Tipo 7 (Vale do Rio Doce)</span>
            <div className="text-2xl sm:text-3xl font-black text-blue-400">
              R$ {marketQuote.conilonType7Brl.toLocaleString('pt-BR')}
            </div>
            <p className="text-xs text-stone-400">Atualizado: {new Date(marketQuote.date).toLocaleDateString('pt-BR')} ({marketQuote.source})</p>
          </div>
        </div>

        {/* Sale Simulation Box */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-4 text-sm">
          <h2 className="font-bold text-stone-100 text-sm sm:text-base flex items-center gap-2">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
            <span>Simulador de Preço de Venda x Margem</span>
          </h2>

          <div className="space-y-2.5">
            <label className="block font-bold text-stone-300 text-xs sm:text-sm">Arraste o valor da saca simulado (R$):</label>
            <input
              type="range"
              min="800"
              max="2000"
              step="10"
              value={simulatedPrice}
              onChange={(e) => setSimulatedPrice(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-stone-400 font-mono text-xs">
              <span>R$ 800/sc</span>
              <span className="font-bold text-amber-400">R$ {simulatedPrice}/sc</span>
              <span>R$ 2.000/sc</span>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800 grid grid-cols-2 gap-3 text-center">
            <div>
              <span className="text-stone-400 text-xs font-medium">Custo Médio Produção</span>
              <div className="font-bold text-stone-200 text-sm sm:text-base mt-0.5">R$ 680,00 / sc</div>
            </div>

            <div>
              <span className="text-stone-400 text-xs font-medium">Margem Simulada</span>
              <div className="font-black text-emerald-400 text-sm sm:text-base mt-0.5">{marginWithSimulation.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-stone-900 border border-stone-800 rounded-3xl text-stone-300 text-sm text-center font-medium">
      Selecione um módulo no menu lateral para visualizar seus dados.
    </div>
  );
};

