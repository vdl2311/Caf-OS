/**
 * CAFÉ OS — Módulo CaféVision (Visão Computacional por IA)
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import { VisionAnalysis } from '../types';
import { Camera, Upload, Sparkles, CheckCircle2, RefreshCw, X } from 'lucide-react';

export const CafeVisionModule: React.FC = () => {
  const { plots, visionAnalyses, analyzeImageWithVision } = useFarm();

  const [selectedPlotName, setSelectedPlotName] = useState(plots[0]?.name || 'Talhão 01');
  const [contextText, setContextText] = useState('');
  const [selectedImageBase64, setSelectedImageBase64] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeResult, setActiveResult] = useState<VisionAnalysis | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRunAnalysis = async () => {
    if (!selectedImageBase64) return;

    setIsAnalyzing(true);
    setActiveResult(null);

    try {
      const result = await analyzeImageWithVision(selectedImageBase64, selectedPlotName, contextText);
      setActiveResult(result);
    } catch {
      // Handled in context fallback
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="cafevision-module-root">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-sm font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Visão Computacional & Diagnóstico Fotográfico
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-100">CaféVision IA</h1>
          <p className="text-base text-stone-400 mt-0.5">
            Fotografe folhas, frutos ou ramos com suspeita de pragas ou deficiência nutricional para diagnóstico instantâneo.
          </p>
        </div>
      </div>

      {/* Upload & Setup Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
          <h2 className="font-bold text-stone-100 text-base flex items-center gap-2">
            <Camera className="w-5 h-5 text-amber-400" />
            <span>Enviar Imagem da Lavoura</span>
          </h2>

          <div className="space-y-3.5 text-sm">
            <div>
              <label className="block font-bold text-stone-300 mb-1">Selecionar Talhão</label>
              <select
                value={selectedPlotName}
                onChange={(e) => setSelectedPlotName(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 focus:outline-none focus:border-amber-500 font-medium"
              >
                {plots.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.cultivar})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-stone-300 mb-1">Observação do Sintoma (Opcional)</label>
              <input
                type="text"
                value={contextText}
                onChange={(e) => setContextText(e.target.value)}
                placeholder="Ex: Folhas novas amarelecidas no terço superior"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>

            {/* Photo Picker Box */}
            <div className="border-2 border-dashed border-stone-800 rounded-2xl p-6 text-center hover:border-amber-500/50 transition-colors relative bg-stone-950/40">
              {selectedImageBase64 ? (
                <div className="relative max-h-48 overflow-hidden rounded-xl">
                  <img src={selectedImageBase64} alt="CaféVision Upload" className="w-full h-48 object-cover rounded-xl" />
                  <button
                    onClick={() => setSelectedImageBase64(null)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-stone-950/80 text-stone-200 hover:text-red-400 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer space-y-2.5 block">
                  <Upload className="w-8 h-8 text-amber-400 mx-auto" />
                  <div className="font-bold text-stone-200 text-sm">Clique para carregar ou tirar foto</div>
                  <p className="text-sm text-stone-400">Suporta JPG, PNG ou fotos direto da câmera móvel</p>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              )}
            </div>

            <button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing || !selectedImageBase64}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-stone-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20 transition-all cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Analisando com Visão Computacional...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Solicitar Diagnóstico CaféVision</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Diagnostic Results Display */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
          <h2 className="font-bold text-stone-100 text-base flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Resultado da Análise IA</span>
          </h2>

          {activeResult ? (
            <div className="space-y-4 animate-fadeIn text-sm">
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-stone-950 border border-stone-800">
                <div>
                  <span className="text-stone-400 font-medium">Talhão Alvo</span>
                  <div className="font-bold text-stone-100 text-sm">{activeResult.plotName}</div>
                </div>

                <div className="text-right">
                  <span className="text-stone-400 font-medium">Nível de Severidade</span>
                  <div>
                    <span className="font-extrabold text-red-400 bg-red-950 px-2.5 py-0.5 rounded-md border border-red-800 uppercase text-sm">
                      {activeResult.severity}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-stone-300">Problemas Detectados ({activeResult.confidencePct}% Confiança)</span>
                <div className="space-y-1.5">
                  {activeResult.detectedIssues.map((issue, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-stone-950 border border-stone-800 font-bold text-amber-400">
                      • {issue}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-bold text-stone-300">Explicação Visual detalhada</span>
                <p className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 text-stone-300 leading-relaxed font-medium">
                  {activeResult.explanation}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-bold text-emerald-400">Próximos Passos Recomendados</span>
                <div className="space-y-1.5">
                  {activeResult.suggestedSteps.map((step, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-300 flex items-start gap-2 font-medium">
                      <span className="font-bold text-amber-400 shrink-0">{idx + 1}.</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center text-stone-500 space-y-2">
              <Camera className="w-10 h-10 text-stone-600" />
              <p className="text-sm text-stone-400 max-w-xs">Carregue uma imagem à esquerda para visualizar o diagnóstico do CaféVision.</p>
            </div>
          )}
        </div>
      </div>

      {/* Historical Analyses Gallery */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-3.5">
        <h2 className="font-bold text-stone-100 text-base">Histórico de Análises Fotográficas ({visionAnalyses.length})</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visionAnalyses.map((vis) => (
            <div key={vis.id} className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 flex gap-3.5 text-sm card-hover-fx">
              <img src={vis.imageUrl} alt="Analysis" className="w-24 h-24 object-cover rounded-xl shrink-0" />
              <div className="space-y-1 min-w-0 flex-1">
                <div className="font-bold text-stone-100 text-sm truncate">{vis.plotName}</div>
                <div className="text-sm font-bold text-amber-400 truncate">{vis.detectedIssues.join(', ')}</div>
                <p className="text-stone-400 text-sm line-clamp-2 leading-relaxed">{vis.explanation}</p>
                <div className="text-sm text-stone-500 pt-1 font-mono">{vis.analyzedAt.split('T')[0]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

