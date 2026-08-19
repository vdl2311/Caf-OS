/**
 * CAFÉ OS — Central de Alertas e Notificações (Módulo 'alertas')
 * Gerenciamento de avisos fitossanitários, estoque, máquinas e meteorologia
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  CheckCheck,
  Filter,
  ArrowRight,
  ShieldAlert,
  Clock,
  Sparkles,
} from 'lucide-react';

export const AlertsModule: React.FC = () => {
  const { alerts, markAlertAsRead, markAllAlertsAsRead, setActiveModule } = useFarm();
  const [filterPriority, setFilterPriority] = useState<string>('TODOS');
  const [filterStatus, setFilterStatus] = useState<'TODOS' | 'NAO_LIDOS' | 'LIDOS'>('TODOS');

  const unreadCount = alerts.filter((a) => !a.read).length;

  const filteredAlerts = alerts.filter((alert) => {
    if (filterPriority !== 'TODOS' && alert.priority !== filterPriority) return false;
    if (filterStatus === 'NAO_LIDOS' && alert.read) return false;
    if (filterStatus === 'LIDOS' && !alert.read) return false;
    return true;
  });

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'CRITICO':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800 text-sm font-black uppercase tracking-wider">
            <AlertOctagon className="w-3 h-3 text-red-400" />
            <span>Crítico</span>
          </span>
        );
      case 'ALTO':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-950/80 text-red-300 border border-red-800/80 text-sm font-black uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3 text-red-400" />
            <span>Alto Risco</span>
          </span>
        );
      case 'MODERADO':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/80 text-sm font-bold uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            <span>Atenção</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-800 text-sm font-bold uppercase tracking-wider">
            <Info className="w-3 h-3 text-blue-400" />
            <span>Informativo</span>
          </span>
        );
    }
  };

  const handleActionClick = (origin: string) => {
    const org = origin.toLowerCase();
    if (org.includes('fitossanit') || org.includes('praga')) {
      setActiveModule('fitossanidade');
    } else if (org.includes('estoque')) {
      setActiveModule('estoque');
    } else if (org.includes('máquina') || org.includes('maquina') || org.includes('trator')) {
      setActiveModule('maquinas');
    } else if (org.includes('clima') || org.includes('chuva')) {
      setActiveModule('clima');
    } else {
      setActiveModule('ia');
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="alerts-module-root">
      {/* Header Bar */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-sm font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Central de Alertas & Mensagens</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-100 flex items-center gap-3">
            <span>Mensagens da Fazenda</span>
            {unreadCount > 0 && (
              <span className="text-sm font-extrabold px-2.5 py-1 rounded-full bg-red-500 text-white shadow-md">
                {unreadCount} não {unreadCount === 1 ? 'lida' : 'lidas'}
              </span>
            )}
          </h1>
          <p className="text-base text-stone-400 mt-1">
            Notificações operacionais, avisos fitossanitários e alertas de recursos em tempo real.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={() => markAllAlertsAsRead && markAllAlertsAsRead()}
            className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-750 text-amber-400 hover:text-amber-300 border border-stone-700/80 font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm self-start sm:self-auto"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Marcar Todas como Lidas</span>
          </button>
        )}
      </div>

      {/* Filter and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-900 p-3.5 sm:p-4 rounded-2xl border border-stone-800 text-sm">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-stone-300 font-bold">Filtrar por:</span>
          
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-stone-950 border border-stone-800 rounded-xl px-3 py-1.5 text-stone-200 focus:outline-none focus:border-amber-500 font-medium"
          >
            <option value="TODOS">Todas as Prioridades</option>
            <option value="ALTO">Alto Risco / Crítico</option>
            <option value="MODERADO">Moderado / Atenção</option>
            <option value="BAIXO">Baixo / Informativo</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="bg-stone-950 border border-stone-800 rounded-xl px-3 py-1.5 text-stone-200 focus:outline-none focus:border-amber-500 font-medium"
          >
            <option value="TODOS">Todos os Estados</option>
            <option value="NAO_LIDOS">Não Lidas Apenas</option>
            <option value="LIDOS">Lidas</option>
          </select>
        </div>

        <div className="text-stone-400 text-sm font-medium">
          Exibindo {filteredAlerts.length} de {alerts.length} mensagens
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-12 text-center space-y-3 shadow-sm">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-stone-200">Nenhuma mensagem encontrada</h3>
            <p className="text-sm text-stone-400 max-w-sm mx-auto">
              Sua lavoura e recursos operacionais estão sem pendências ou alertas no filtro selecionado.
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            return (
              <div
                key={alert.id}
                className={`p-4 sm:p-5 rounded-2xl sm:rounded-3xl border transition-all card-hover-fx ${
                  alert.read
                    ? 'bg-stone-900/60 border-stone-800/80 opacity-80'
                    : 'bg-stone-900 border-amber-500/30 shadow-md ring-1 ring-amber-500/10'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      {getPriorityBadge(alert.priority)}
                      <span className="px-2 py-0.5 rounded-md bg-stone-800 text-stone-300 font-mono text-sm font-semibold">
                        {alert.origin}
                      </span>
                      {alert.plotName && (
                        <span className="text-sm font-bold text-amber-400">
                          • {alert.plotName}
                        </span>
                      )}
                      {!alert.read && (
                        <span className="w-2 h-2 rounded-full bg-amber-500" title="Mensagem Nova" />
                      )}
                    </div>

                    <h2 className="text-sm sm:text-base font-bold text-stone-100 leading-snug">
                      {alert.message}
                    </h2>

                    {alert.suggestedAction && (
                      <div className="p-3 rounded-xl bg-stone-950 border border-stone-800/80 text-sm text-stone-300 space-y-1">
                        <span className="font-extrabold text-amber-400 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Ação Recomendada pela Café IA:</span>
                        </span>
                        <p className="leading-relaxed font-medium">{alert.suggestedAction}</p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-sm text-stone-500 pt-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(alert.createdAt).toLocaleString('pt-BR')}</span>
                    </div>
                  </div>

                  {/* Actions column */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800 shrink-0">
                    <button
                      onClick={() => handleActionClick(alert.origin)}
                      className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-extrabold text-sm flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Ver Módulo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {!alert.read ? (
                      <button
                        onClick={() => markAlertAsRead(alert.id)}
                        className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-750 text-stone-300 text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Marcar Lida</span>
                      </button>
                    ) : (
                      <span className="text-sm text-stone-500 font-medium px-2 py-1">
                        ✓ Lida
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
