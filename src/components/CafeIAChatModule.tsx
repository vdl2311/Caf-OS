/**
 * CAFÉ OS — Agente Café IA Chat Module
 * High legibility, adaptive theme contrast, and natural conversation workflow
 */

import React, { useState, useRef, useEffect } from 'react';
import Markdown from 'react-markdown';
import { useFarm } from '../context/FarmContext';
import { AIChatMessage } from '../types';
import {
  Bot,
  Send,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  ArrowDown,
  Trash2,
  Database,
  Calculator,
  Compass,
} from 'lucide-react';

export const CafeIAChatModule: React.FC = () => {
  const { sendAIChat, property } = useFarm();

  const propertyDisplayName = property.name.toLowerCase().startsWith('fazenda')
    ? property.name
    : `Fazenda ${property.name}`;

  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Olá, Ageu! Sou a **Café IA**, seu agrônomo e consultor virtual na **${propertyDisplayName}**.\n\nTenho acesso direto aos registros de custos, telemetria climática, alertas fitossanitários e talhões da propriedade.\n\nComo posso ajudar você hoje?`,
      dataType: 'DADO_REGISTRADO',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [isLargeFont, setIsLargeFont] = useState(false);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const lastSenderRef = useRef<'user' | 'assistant' | null>(null);

  const promptSuggestions = [
    'Como estão meus custos esse mês?',
    'Qual talhão merece mais atenção?',
    'Qual o custo médio por saca?',
    'Como está o risco de ferrugem e bicho-mineiro?',
    'Qual foi minha produção histórica no ano passado?',
    'Quais tarefas e compras estão pendentes?',
  ];

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 120;
    setShowScrollBottom(!isNearBottom);
  };

  const scrollToBottom = () => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (messages.length === 0) return;
    const lastMsg = messages[messages.length - 1];

    const timer = setTimeout(() => {
      const container = scrollContainerRef.current;
      const targetEl = lastMessageRef.current;

      if (!container || !targetEl) return;

      if (lastMsg.sender === 'assistant' && lastSenderRef.current === 'assistant') {
        const containerRect = container.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        const offsetTop = targetRect.top - containerRect.top + container.scrollTop - 16;
        container.scrollTo({
          top: Math.max(0, offsetTop),
          behavior: 'smooth',
        });
      } else {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth',
        });
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: AIChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    lastSenderRef.current = 'user';
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendAIChat(query);
      lastSenderRef.current = 'assistant';
      const assistantMsg: AIChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: response.reply,
        dataType: (response.dataType as any) || 'DADO_REGISTRADO',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      lastSenderRef.current = 'assistant';
      const errorMsg: AIChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: 'Não consegui me comunicar com o servidor no momento. Verifique sua conexão ou tente novamente.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Deseja reiniciar a conversa com a Café IA?')) {
      setMessages([
        {
          id: `msg-${Date.now()}`,
          sender: 'assistant',
          text: `Conversa reiniciada! Como posso te ajudar na ${propertyDisplayName} agora?`,
          dataType: 'DADO_REGISTRADO',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  };

  const renderBadge = (type?: string) => {
    switch (type) {
      case 'DADO_REGISTRADO':
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 text-base font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Dado Registrado</span>
          </span>
        );
      case 'ESTIMATIVA':
        return (
          <span className="inline-flex items-center gap-1 bg-amber-950/80 text-amber-300 border border-amber-700/60 text-base font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
            <Calculator className="w-3 h-3 text-amber-400" />
            <span>Estimativa</span>
          </span>
        );
      case 'PREVISAO':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-950/80 text-blue-300 border border-blue-700/60 text-base font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
            <Compass className="w-3 h-3 text-blue-400" />
            <span>Previsão</span>
          </span>
        );
      case 'DADO_EXTERNO':
        return (
          <span className="inline-flex items-center gap-1 bg-purple-950/80 text-purple-300 border border-purple-700/60 text-base font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
            <Database className="w-3 h-3 text-purple-400" />
            <span>Dado Externo</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-130px)] sm:h-[calc(100vh-140px)] min-h-[460px] max-h-[880px] pb-2 sm:pb-4 animate-fadeIn" id="cafe-ia-module-root">
      {/* Header Bar */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-md flex items-center justify-between gap-3 shrink-0 mb-3">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-stone-950 font-black flex items-center justify-center shadow-md shrink-0">
            <Bot className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <h1 className="text-base sm:text-xl font-extrabold text-stone-100 truncate">
                Agente Café IA
              </h1>
              <span className="text-xs sm:text-sm font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                Agrônomo Virtual
              </span>
            </div>
            <p className="text-base text-stone-400 truncate mt-0.5">
              Consultoria baseada nos registros da {propertyDisplayName}.
            </p>
          </div>
        </div>

        {/* Action Controls: Font Zoom & Reset */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => setIsLargeFont(!isLargeFont)}
            className={`px-2 sm:px-3 py-1.5 rounded-xl border text-base font-bold flex items-center gap-1 transition-colors cursor-pointer ${
              isLargeFont
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
            title="Alternar tamanho da letra para facilitar a leitura"
          >
            <span>{isLargeFont ? 'Aa+' : 'Aa'}</span>
          </button>

          <button
            onClick={handleClearChat}
            className="p-1.5 sm:p-2 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-800 text-stone-400 hover:text-red-400 transition-colors cursor-pointer"
            title="Limpar histórico da conversa"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Chat Container with Fixed Bottom Form */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl sm:rounded-3xl shadow-xl flex-1 flex flex-col min-h-0 relative overflow-hidden">
        
        {/* Messages Scroll Area - ONLY this area scrolls */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto custom-scrollbar p-3.5 sm:p-5 space-y-4 min-h-0"
        >
          {messages.map((msg, index) => {
            const isLastMessage = index === messages.length - 1;
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                ref={isLastMessage ? lastMessageRef : null}
                className={`flex items-start gap-2.5 sm:gap-3.5 ${
                  isUser ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                {isUser ? (
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-stone-800 border border-stone-700 text-stone-100 font-bold flex items-center justify-center shrink-0 shadow-sm text-base">
                    A
                  </div>
                ) : (
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-stone-950 font-black flex items-center justify-center shrink-0 shadow-sm">
                    <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                )}

                {/* Message Content Bubble */}
                <div
                  className={`max-w-[88%] sm:max-w-2xl space-y-1.5 ${
                    isUser ? 'text-right' : 'text-left'
                  }`}
                >
                  {/* Sender Name & Meta */}
                  <div
                    className={`flex items-center gap-2 text-sm text-stone-400 px-1 ${
                      isUser ? 'justify-end' : 'justify-start flex-wrap'
                    }`}
                  >
                    <span className="font-bold text-stone-300">
                      {isUser ? 'Você' : 'Café IA'}
                    </span>
                    <span className="text-stone-500 text-sm">• {msg.timestamp}</span>
                    {!isUser && renderBadge(msg.dataType)}
                  </div>

                  {/* Bubble Box */}
                  <div
                    className={`p-3.5 sm:p-5 rounded-2xl shadow-md ${
                      isUser
                        ? 'bg-amber-600 text-stone-950 font-semibold rounded-tr-none'
                        : 'bg-stone-950 border border-stone-800 text-stone-100 rounded-tl-none'
                    } ${
                      isLargeFont
                        ? 'text-base sm:text-lg leading-relaxed'
                        : 'text-sm sm:text-base leading-relaxed'
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="markdown-body space-y-2.5">
                        <Markdown
                          components={{
                            p: ({ children }) => (
                              <p className="mb-2.5 last:mb-0 leading-relaxed text-stone-200">
                                {children}
                              </p>
                            ),
                            strong: ({ children }) => (
                              <strong className="font-extrabold text-amber-400">
                                {children}
                              </strong>
                            ),
                            ul: ({ children }) => (
                              <ul className="my-2.5 pl-5 list-disc space-y-1.5 text-stone-200">
                                {children}
                              </ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="my-2.5 pl-5 list-decimal space-y-1.5 text-stone-200">
                                {children}
                              </ol>
                            ),
                            li: ({ children }) => (
                              <li className="leading-relaxed">{children}</li>
                            ),
                            h1: ({ children }) => (
                              <h1 className="text-lg sm:text-xl font-extrabold text-stone-100 mt-3 mb-1.5">
                                {children}
                              </h1>
                            ),
                            h2: ({ children }) => (
                              <h2 className="text-base sm:text-lg font-bold text-stone-100 mt-2.5 mb-1">
                                {children}
                              </h2>
                            ),
                            h3: ({ children }) => (
                              <h3 className="text-sm sm:text-base font-bold text-stone-100 mt-2 mb-1">
                                {children}
                              </h3>
                            ),
                          }}
                        >
                          {msg.text}
                        </Markdown>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Loading Indicator Bubble */}
          {isLoading && (
            <div className="flex items-start gap-3 animate-pulse">
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-amber-500 text-stone-950 font-black flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-950 border border-stone-800 text-stone-300 text-base flex items-center gap-2.5">
                <RefreshCw className="w-4 h-4 animate-spin text-amber-400 shrink-0" />
                <span>Consultando registros da {propertyDisplayName} e preparando resposta...</span>
              </div>
            </div>
          )}
        </div>

        {/* Floating Scroll to Bottom Button */}
        {showScrollBottom && (
          <button
            onClick={scrollToBottom}
            className="absolute bottom-24 sm:bottom-28 right-4 sm:right-6 px-3.5 py-1.5 sm:py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-xl flex items-center gap-1.5 transition-all z-20 cursor-pointer animate-bounce"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            <span>Ir para o final</span>
          </button>
        )}

        {/* Fixed Bottom Controls Section (Suggestions & Input Bar) */}
        <div className="p-2.5 sm:p-4 bg-stone-950/95 border-t border-stone-800 shrink-0 space-y-2 backdrop-blur z-10">
          {/* Collapsible Prompt Suggestions */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-base uppercase font-extrabold text-stone-400 tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Sugestões Rápidas</span>
              </span>
              <button
                type="button"
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="text-base text-amber-500 hover:underline font-semibold flex items-center gap-0.5 cursor-pointer"
              >
                <span>{showSuggestions ? 'Ocultar' : 'Ver sugestões'}</span>
                {showSuggestions ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {showSuggestions && (
              <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1 text-sm">
                {promptSuggestions.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSendMessage(prompt)}
                    disabled={isLoading}
                    className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/50 text-stone-300 hover:text-amber-400 whitespace-nowrap transition-all cursor-pointer shrink-0 font-medium disabled:opacity-50 text-base"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="pt-0.5"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder="Pergunte sobre sua lavoura, clima ou custos..."
                className={`flex-1 bg-stone-900 border border-stone-800 rounded-2xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors shadow-inner disabled:opacity-60 ${
                  isLargeFont ? 'text-base sm:text-lg' : 'text-base'
                }`}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 sm:p-3 rounded-2xl bg-amber-600 hover:bg-amber-500 disabled:bg-stone-800 text-stone-950 transition-all cursor-pointer font-bold disabled:cursor-not-allowed shadow-md shrink-0"
                title="Enviar mensagem"
              >
                <Send className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};


