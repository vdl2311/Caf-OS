/**
 * CAFÉ OS — Central Dashboard Module ("Como está minha fazenda hoje?")
 * Pristine visual hierarchy, clean responsive grid & fluid action states
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import { getGreeting } from './Header';
import {
  Sparkles,
  Bot,
  DollarSign,
  CloudSun,
  Bug,
  ArrowRight,
  Sprout,
  Activity,
  ChevronRight,
  Send,
  Calendar,
  CheckCircle2,
  MapPin,
  Compass,
} from 'lucide-react';

export const DashboardModule: React.FC = () => {
  const {
    user,
    property,
    plots,
    farmHealth,
    alerts,
    expenses,
    revenues,
    weather,
    fieldEntries,
    addFieldEntry,
    setActiveModule,
    setIsReconfigureModalOpen,
  } = useFarm();

  const [quickInput, setQuickInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quickAIResponse, setQuickAIResponse] = useState<string | null>(null);

  const totalExpenseSum = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalRevenueSum = revenues.reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalRevenueSum - totalExpenseSum;

  const criticalAlerts = alerts.filter((a) => a.priority === 'CRITICO' || a.priority === 'ALTO').length;
  const warningAlerts = alerts.filter((a) => a.priority === 'MODERADO').length;

  const handleQuickDiarySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;

    setIsSubmitting(true);
    setQuickAIResponse(null);

    try {
      const res = await fetch('/api/ai/parse-diary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ textInput: quickInput, plots }),
      });
      const parsed = await res.json();

      await addFieldEntry({
        date: new Date().toISOString().split('T')[0],
        category: (parsed.category as any) || 'OBSERVACAO',
        description: parsed.description || quickInput,
        rawInputText: quickInput,
        cost: parsed.cost,
        quantity: parsed.quantity,
        unit: parsed.unit,
        workerName: parsed.workerName,
        plotName: parsed.plotName || plots[0]?.name,
        parsedByAI: true,
      });

      setQuickAIResponse(`✓ Registro salvo com IA: Categoria "${parsed.category}" no ${parsed.plotName || 'Talhão 01'}.`);
      setQuickInput('');
    } catch {
      await addFieldEntry({
        date: new Date().toISOString().split('T')[0],
        category: 'OBSERVACAO',
        description: quickInput,
        parsedByAI: false,
      });
      setQuickAIResponse('✓ Registro salvo no Diário de Campo.');
      setQuickInput('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="dashboard-module-root">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/40 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-600/10 via-transparent to-transparent pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <button
                onClick={() => setIsReconfigureModalOpen(true)}
                className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/30 flex items-center gap-1 transition-colors cursor-pointer"
                title="Clique para reconfigurar a fazenda ou alterar o município"
              >
                <MapPin className="w-3 h-3" />
                <span>{property.location}</span>
                <span className="text-[10px] text-amber-300 font-mono underline ml-1">Reconfigurar</span>
              </button>
              <span className="text-stone-400 text-xs font-medium">Safra 2025/2026</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-100 tracking-tight">
              {getGreeting()}, <span className="text-amber-500">{(user?.displayName || 'Produtor').split(' ')[0]}</span>
            </h1>
            <p className="text-stone-300 text-sm mt-1 font-normal">
              Panorama operacional de <strong className="text-stone-100">{property.name}</strong> ({property.totalAreaHa} ha)
            </p>
          </div>

          {/* Quick Stats Badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span>{criticalAlerts} Crítico</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-800/80 text-amber-300 text-xs font-semibold">
              <span>{warningAlerts} Atenção</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs font-semibold">
              <span>Talhões Calibrados</span>
            </div>

            <button
              onClick={() => setActiveModule('ia')}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-600/20 transition-all cursor-pointer shrink-0"
            >
              <Bot className="w-4 h-4" />
              <span>Perguntar à Café IA</span>
            </button>
          </div>
        </div>
      </div>

      {/* ÍNDICE DE SAÚDE DA FAZENDA & RADAR CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Farm Health Index Panel */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-amber-500" />
                <h2 className="font-extrabold text-stone-100 text-base">Índice de Saúde da Fazenda</h2>
              </div>
              <span className="text-xs font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                {farmHealth.statusText || 'Estável'}
              </span>
            </div>

            <div className="flex items-baseline gap-3 my-2">
              <span className="text-4xl sm:text-5xl font-black text-amber-400 font-mono">
                {farmHealth.score}
              </span>
              <span className="text-stone-400 text-sm font-medium">/ 100 pontos</span>
            </div>

            <p className="text-xs text-stone-400 mt-2">
              Índice consolidado ponderando vigor espectral NDVI de {property.location}, umidade do solo e adubação.
            </p>
          </div>

          <div className="pt-4 border-t border-stone-800/80 mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-stone-950/60 p-2 rounded-xl border border-stone-800/60">
              <div className="text-stone-400 text-[10px]">Vigor Médio</div>
              <div className="font-bold text-emerald-400 text-sm">0.74 NDVI</div>
            </div>
            <div className="bg-stone-950/60 p-2 rounded-xl border border-stone-800/60">
              <div className="text-stone-400 text-[10px]">Água no Solo</div>
              <div className="font-bold text-blue-400 text-sm">{weather.humidityPct}%</div>
            </div>
            <div className="bg-stone-950/60 p-2 rounded-xl border border-stone-800/60">
              <div className="text-stone-400 text-[10px]">Fitossanitário</div>
              <div className="font-bold text-amber-400 text-sm">Monitorado</div>
            </div>
          </div>
        </div>

        {/* Quick Microclimate Radar */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CloudSun className="w-5 h-5 text-blue-400" />
                <h2 className="font-extrabold text-stone-100 text-base">Radar Climático Exato</h2>
              </div>
              <button
                onClick={() => setActiveModule('clima')}
                className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
              >
                <span>Detalhes</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-stone-100">{weather.tempC}°C</div>
                <div className="text-xs text-stone-400 mt-0.5">
                  Min {weather.tempMinC}°C • Max {weather.tempMaxC}°C
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-stone-300">Chuva (7 dias)</div>
                <div className="text-xl font-black text-cyan-400">{weather.rainMm7Days} mm</div>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-2xl bg-blue-950/40 border border-blue-800/50 flex items-center justify-between text-xs">
              <span className="text-blue-300 font-medium">Risco de Déficit Hídrico:</span>
              <strong className="text-amber-400 font-bold uppercase">{weather.waterRisk}</strong>
            </div>
          </div>

          <div className="text-[11px] text-stone-400 mt-3 flex items-center justify-between">
            <span>Evapotranspiração: <strong className="text-stone-200">{weather.evapotranspirationMmDay} mm/dia</strong></span>
            <span>Umidade: <strong className="text-stone-200">{weather.humidityPct}%</strong></span>
          </div>
        </div>

        {/* Finance Snapshot */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <h2 className="font-extrabold text-stone-100 text-base">Fluxo Operacional</h2>
              </div>
              <button
                onClick={() => setActiveModule('financeiro')}
                className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
              >
                <span>Financeiro</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-400">Despesas Registradas:</span>
                <span className="font-mono font-bold text-red-400">
                  R$ {totalExpenseSum.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-400">Receitas Contratadas:</span>
                <span className="font-mono font-bold text-emerald-400">
                  R$ {totalRevenueSum.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs pt-2 border-t border-stone-800 font-bold">
                <span className="text-stone-300">Resultado Operacional:</span>
                <span className={`font-mono ${netProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  R$ {netProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs">
            <span className="text-stone-400">Custo Médio / Ha:</span>
            <span className="font-mono font-bold text-stone-200">
              R$ {property.totalAreaHa > 0 ? (totalExpenseSum / property.totalAreaHa).toFixed(0) : '0'} /ha
            </span>
          </div>
        </div>
      </div>

      {/* QUICK AI DIARY INPUT ("Escreva ou fale o que aconteceu hoje na fazenda") */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-extrabold text-stone-100 text-sm">Entrada Rápida com Inteligência Artificial</h3>
            <p className="text-xs text-stone-400">
              A Café IA interpreta insumos, custos, talhões e mão de obra automaticamente.
            </p>
          </div>
        </div>

        <form onSubmit={handleQuickDiarySubmit} className="space-y-3">
          <div className="relative">
            <input
              type="text"
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              placeholder="Ex: Apliquei 4 sacos de adubo 20-00-20 no Talhão 01 gasto de R$ 900 com o João..."
              className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-4 py-3.5 pr-28 text-stone-100 placeholder-stone-500 text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium"
            />
            <button
              type="submit"
              disabled={isSubmitting || !quickInput.trim()}
              className="absolute right-2 top-2 bottom-2 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-stone-950 font-extrabold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-amber-600/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Salvando...' : 'Lançar'}</span>
            </button>
          </div>

          {quickAIResponse && (
            <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-800/80 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{quickAIResponse}</span>
            </div>
          )}
        </form>
      </div>

      {/* RECENT FIELD ENTRIES & TALHÕES OVERVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Talhões Ativos */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sprout className="w-5 h-5 text-amber-500" />
              <h3 className="font-extrabold text-stone-100 text-base">Talhões da Fazenda ({plots.length})</h3>
            </div>
            <button
              onClick={() => setActiveModule('fazenda')}
              className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
            >
              <span>Ver Mapa Satélite</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {plots.map((plot) => (
              <div
                key={plot.id}
                onClick={() => setActiveModule('fazenda')}
                className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800/90 hover:border-amber-500/50 transition-colors flex items-center justify-between cursor-pointer group"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-stone-200 text-xs group-hover:text-amber-400 transition-colors">
                    {plot.name}
                  </div>
                  <div className="text-xs text-stone-400 font-medium">
                    {plot.cultivar} • {plot.species} ({plot.areaHa} ha)
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-amber-400">
                    {plot.historicalYieldBagsPerHa} sc/ha
                  </span>
                  <div className="text-[10px] text-stone-500 uppercase font-bold">{plot.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Últimas Atividades do Diário */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              <h3 className="font-extrabold text-stone-100 text-base">Últimas Atividades Registradas</h3>
            </div>
            <button
              onClick={() => setActiveModule('diario')}
              className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
            >
              <span>Diário Completo</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {fieldEntries.slice(0, 4).map((entry) => (
              <div
                key={entry.id}
                className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800/90 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-200 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>{entry.category}</span>
                    {entry.plotName && (
                      <span className="text-stone-400 font-normal">• {entry.plotName}</span>
                    )}
                  </span>
                  <span className="text-[11px] text-stone-500 font-mono">{entry.date}</span>
                </div>
                <p className="text-stone-300 text-xs font-normal line-clamp-1">{entry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
