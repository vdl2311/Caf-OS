/**
 * CAFÉ OS — Oráculo da Safra (Simulações de Decisão e Impacto Financeiro)
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import { OracleSimulation } from '../types';
import { Sparkles, RefreshCw } from 'lucide-react';

export const OracleModule: React.FC = () => {
  const { oracleSimulations, runOracleSimulation } = useFarm();

  const [promptText, setPromptText] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeSimulation, setActiveSimulation] = useState<OracleSimulation | null>(oracleSimulations[0] || null);

  const predefinedScenarios = [
    'O que acontece se eu aplicar 20% a mais de Nitrogênio no Talhão 01 antes das chuvas de novembro?',
    'E se a seca no Vale do Rio Doce durar mais 30 dias sem irrigação no Talhão 02?',
    'E se eu vender 300 sacas no mercado futuro a R$ 1.350/saca agora?',
    'O que acontece se eu contratar uma colhedora automotriz em vez de colheita manual?',
  ];

  const handleRunSimulation = async (scenarioToRun?: string) => {
    const text = scenarioToRun || promptText;
    if (!text.trim()) return;

    setIsSimulating(true);

    try {
      const result = await runOracleSimulation(text);
      setActiveSimulation(result);
      setPromptText('');
    } catch {
      // Handled in context fallback
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="oracle-module-root">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-sm font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Simulador Agronômico-Financeiro
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-100 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-400" />
            <span>Oráculo da Safra IA</span>
          </h1>
          <p className="text-base text-stone-400 mt-0.5">
            Simule o impacto financeiro e de produtividade de decisões agronômicas ou choque de mercado antes de investir.
          </p>
        </div>
      </div>

      {/* Simulator Input Box */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
        <label className="block text-sm font-bold text-stone-200">
          O que você gostaria de simular na sua fazenda?
        </label>

        <div className="relative">
          <textarea
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            rows={3}
            placeholder="Exemplo: O que acontece se eu investir R$ 15.000 em adubação foliar no Talhão 02 durante o enchimento dos grãos?"
            className="w-full bg-stone-950 border border-stone-800 rounded-2xl p-4 pb-14 sm:pb-4 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors resize-none font-medium"
          />

          <button
            onClick={() => handleRunSimulation()}
            disabled={isSimulating || !promptText.trim()}
            className="sm:absolute right-3 bottom-3 mt-2 sm:mt-0 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-stone-950 font-extrabold text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md"
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Simulando Cenários...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Simular no Oráculo</span>
              </>
            )}
          </button>
        </div>

        {/* Predefined Scenarios Chips */}
        <div className="pt-2">
          <span className="text-sm uppercase font-bold text-stone-400 mb-2 block">Cenários Prontos para Testar</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {predefinedScenarios.map((scen, idx) => (
              <button
                key={idx}
                onClick={() => handleRunSimulation(scen)}
                className="p-3 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/40 text-stone-300 hover:text-stone-100 text-left transition-all cursor-pointer font-medium leading-snug"
              >
                • {scen}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Simulation Result Comparison (Cenário Atual x Proposto) */}
      {activeSimulation && (
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-5 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-amber-400">Resultado da Simulação</span>
              <h2 className="text-xl font-extrabold text-stone-100 mt-0.5">{activeSimulation.title}</h2>
            </div>

            <span className="px-3.5 py-1.5 rounded-full text-sm font-black bg-emerald-950 text-emerald-300 border border-emerald-800 self-start sm:self-auto shadow-sm">
              ROI Estimado: +{activeSimulation.roiPct}%
            </span>
          </div>

          {/* Side-by-side Scenario Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {/* Current Scenario */}
            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
              <div className="font-bold text-stone-400 uppercase tracking-wider text-sm border-b border-stone-800 pb-2">
                1. Cenário Atual (Mantenha o Manejo)
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Produtividade Projetada:</span>
                  <strong className="text-stone-200">{activeSimulation.currentScenario.yieldBagsPerHa} sacas/ha</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Custo Total Previsto:</span>
                  <span className="text-stone-300">R$ {activeSimulation.currentScenario.costBrl.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Receita Estimada:</span>
                  <span className="text-stone-300">R$ {activeSimulation.currentScenario.revenueBrl.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-800">
                  <span className="font-bold text-stone-300">Lucro Líquido Previsto:</span>
                  <strong className="text-stone-100 text-sm">R$ {activeSimulation.currentScenario.netProfitBrl.toLocaleString('pt-BR')}</strong>
                </div>
              </div>
            </div>

            {/* Proposed Scenario */}
            <div className="p-4 rounded-2xl bg-stone-950 border border-amber-500/50 shadow-lg space-y-3">
              <div className="font-bold text-amber-400 uppercase tracking-wider text-sm border-b border-stone-800 pb-2 flex items-center justify-between">
                <span>2. Cenário Proposto (Com a Mudança)</span>
                <span className="text-sm text-emerald-400 font-black">+ {activeSimulation.yieldDeltaPct}% Sacas</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Produtividade Projetada:</span>
                  <strong className="text-emerald-400 text-sm">{activeSimulation.proposedScenario.yieldBagsPerHa} sacas/ha</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Custo Total Projetado:</span>
                  <span className="text-stone-300">R$ {activeSimulation.proposedScenario.costBrl.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400 font-medium">Receita Total Projetada:</span>
                  <span className="text-stone-300">R$ {activeSimulation.proposedScenario.revenueBrl.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-800">
                  <span className="font-bold text-stone-200">Lucro Líquido Projetado:</span>
                  <strong className="text-emerald-400 text-base">R$ {activeSimulation.proposedScenario.netProfitBrl.toLocaleString('pt-BR')}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Agronomic Explanation */}
          <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 text-sm space-y-2 leading-relaxed">
            <span className="font-bold text-amber-400 text-sm">Fundamentação Agronômica & Econômica:</span>
            <p className="text-stone-300 font-medium">{activeSimulation.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

