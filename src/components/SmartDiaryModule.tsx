/**
 * CAFÉ OS — Módulo Diário Inteligente de Campo
 * Sincronizado em tempo real com Firebase Firestore
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  Mic,
  MicOff,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Cloud,
  Layers,
  Calendar,
  DollarSign
} from 'lucide-react';

export const SmartDiaryModule: React.FC = () => {
  const { fieldEntries, addFieldEntry, plots, syncStatus } = useFarm();

  const [inputText, setInputText] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('TODOS');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState(false);

  // AI parsed preview
  const [parsedPreview, setParsedPreview] = useState<{
    category: string;
    description: string;
    cost?: number;
    quantity?: number;
    unit?: string;
    workerName?: string;
    plotName?: string;
    missingInfoPrompt?: string;
  } | null>(null);

  const handleTextParse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsProcessing(true);
    setParsedPreview(null);

    try {
      const res = await fetch('/api/ai/parse-diary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ textInput: inputText, plots }),
      });
      const contentType = res.headers.get('content-type');
      if (res.ok && contentType && contentType.includes('application/json')) {
        const data = await res.json();
        setParsedPreview({
          category: data.category || 'OBSERVACAO',
          description: data.description || inputText,
          cost: data.cost,
          quantity: data.quantity,
          unit: data.unit,
          workerName: data.workerName,
          plotName: data.plotName || plots[0]?.name,
          missingInfoPrompt: data.missingInfoPrompt,
        });
      } else {
        throw new Error('Non-JSON response');
      }
    } catch {
      setParsedPreview({
        category: 'OBSERVACAO',
        description: inputText,
        plotName: plots[0]?.name || 'Talhão 01',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConfirmSave = async () => {
    if (!parsedPreview) return;

    const matchedPlot = plots.find((p) => p.name === parsedPreview.plotName);

    await addFieldEntry({
      date: new Date().toISOString().split('T')[0],
      category: (parsedPreview.category as any) || 'OBSERVACAO',
      description: parsedPreview.description,
      rawInputText: inputText,
      cost: parsedPreview.cost,
      quantity: parsedPreview.quantity,
      unit: parsedPreview.unit,
      workerName: parsedPreview.workerName,
      plotId: matchedPlot?.id,
      plotName: parsedPreview.plotName,
      parsedByAI: true,
    });

    setInputText('');
    setParsedPreview(null);
    setSaveSuccessNotice(true);
    setTimeout(() => setSaveSuccessNotice(false), 4000);
  };

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate audio dictation
      setTimeout(() => {
        setInputText('Comprei 10 sacos de adubo NPK 20-05-20 para o Talhão 01 no valor de R$ 2.100 na Cooperativa.');
        setIsRecording(false);
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  const filteredEntries = fieldEntries.filter((entry) => {
    if (selectedCategoryFilter === 'TODOS') return true;
    return entry.category === selectedCategoryFilter;
  });

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="smart-diary-module-root">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Transformação de Linguagem Natural em Dados
            </span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex items-center gap-1">
              <Cloud className="w-3 h-3" />
              <span>Persistência Firestore Ativa</span>
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-100">Diário Inteligente de Campo</h1>
          <p className="text-sm text-stone-400 mt-0.5">
            Dite ou escreva o que aconteceu no dia. A IA estrutura a operação, custos e direciona para o talhão correto na nuvem.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleRecording}
            className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer ${
              isRecording
                ? 'bg-red-600 text-white animate-pulse shadow-lg shadow-red-600/30'
                : 'bg-stone-800 hover:bg-stone-700 text-amber-400 border border-stone-700'
            }`}
          >
            {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-amber-400" />}
            <span>{isRecording ? 'Gravando Áudio...' : 'Ditar por Voz'}</span>
          </button>
        </div>
      </div>

      {/* Save Success Toast */}
      {saveSuccessNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Registro salvo e sincronizado com o Firebase Firestore com sucesso!</span>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-900/60 text-emerald-200">
            Nuvem OK
          </span>
        </div>
      )}

      {/* Input & AI Processing Box */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
        <form onSubmit={handleTextParse} className="space-y-3">
          <label className="block text-sm font-bold text-stone-200">
            O que aconteceu hoje na fazenda?
          </label>
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={3}
              placeholder="Exemplo: Hoje paguei R$ 180 para João trabalhar na limpeza das canaletas no Talhão 02."
              className="w-full bg-stone-950 border border-stone-800 rounded-2xl p-4 pb-14 sm:pb-4 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors resize-none font-medium"
            />

            <button
              type="submit"
              disabled={isProcessing || !inputText.trim()}
              className="sm:absolute right-3 bottom-3 mt-2 sm:mt-0 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-stone-950 font-extrabold text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isProcessing ? 'Analisando...' : 'Analisar com IA'}</span>
            </button>
          </div>
        </form>

        {/* AI Structuring Preview */}
        {parsedPreview && (
          <div className="p-4 sm:p-5 rounded-2xl bg-stone-950 border border-amber-500/40 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-sm text-amber-400">Estruturação Gerada pela Café IA</span>
              </div>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                Categoria: {parsedPreview.category}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                <span className="text-stone-400 font-medium">Talhão Alvo</span>
                <div className="font-bold text-stone-100 mt-1 text-sm">{parsedPreview.plotName || 'Talhão 01'}</div>
              </div>

              {parsedPreview.cost !== undefined && (
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 font-medium">Valor Extraído</span>
                  <div className="font-bold text-emerald-400 mt-1 text-sm">R$ {parsedPreview.cost.toLocaleString('pt-BR')}</div>
                </div>
              )}

              {parsedPreview.workerName && (
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                  <span className="text-stone-400 font-medium">Trabalhador</span>
                  <div className="font-bold text-stone-100 mt-1 text-sm">{parsedPreview.workerName}</div>
                </div>
              )}
            </div>

            {parsedPreview.missingInfoPrompt && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-950/40 border border-amber-800/80 text-amber-300 text-xs">
                <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                <span>{parsedPreview.missingInfoPrompt}</span>
              </div>
            )}

            <div className="flex justify-end gap-2.5 pt-1">
              <button
                onClick={() => setParsedPreview(null)}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmSave}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-extrabold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirmar e Salvar no Firestore</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Field Diary Entries Timeline */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-3.5">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-stone-100 text-base">Histórico do Diário da Fazenda ({filteredEntries.length})</h2>
            <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-800/60">
              <Cloud className="w-3 h-3" />
              <span>Nuvem Firestore</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1 text-xs">
            {['TODOS', 'ADUBACAO', 'PULVERIZACAO', 'CHUVA', 'MAO_DE_OBRA', 'MANUTENCAO'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategoryFilter === cat
                    ? 'bg-amber-600 text-stone-950'
                    : 'bg-stone-800 text-stone-400 hover:text-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="p-4 sm:p-5 rounded-2xl bg-stone-950 border border-stone-800 hover:border-stone-700 transition-all text-xs space-y-2.5 card-hover-fx"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-amber-400 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-xs uppercase">
                    {entry.category}
                  </span>
                  <span className="font-bold text-stone-200 text-xs">{entry.plotName || 'Fazenda Geral'}</span>
                </div>
                <span className="text-xs font-mono text-stone-400 font-medium">{entry.date}</span>
              </div>

              <p className="text-stone-300 leading-relaxed font-medium text-xs">{entry.description}</p>

              <div className="flex items-center gap-4 text-xs text-stone-400 pt-2 border-t border-stone-900 flex-wrap">
                {entry.cost && (
                  <span className="font-bold text-emerald-400">
                    Custo: R$ {entry.cost.toLocaleString('pt-BR')}
                  </span>
                )}
                {entry.quantity && (
                  <span>Qtd: <strong className="text-stone-200">{entry.quantity} {entry.unit}</strong></span>
                )}
                {entry.workerName && (
                  <span>Trabalhador: <strong className="text-stone-200">{entry.workerName}</strong></span>
                )}
                {entry.parsedByAI && (
                  <span className="ml-auto text-xs font-bold text-amber-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Processado por IA</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
