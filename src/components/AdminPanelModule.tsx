/**
 * CAFÉ OS — Módulo do Administrador / Gestor Multi-Propriedade & Configurações
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import { UserRole } from '../types';
import { UserCheck, Database, CheckCircle2, Sun, Moon } from 'lucide-react';

export const AdminPanelModule: React.FC = () => {
  const { user, setUserRole, property, updatePropertyMode, theme, setTheme } = useFarm();

  const [activeTab, setActiveTab] = useState<'PAPEIS' | 'FIREBASE' | 'AUDITORIA' | 'SAFRAS'>('PAPEIS');

  const rolesList: { role: UserRole; title: string; desc: string }[] = [
    {
      role: 'PRODUTOR',
      title: 'Produtor / Proprietário',
      desc: 'Acesso total a custos, DRE, contratações, simulações do Oráculo e relatórios financeiros.',
    },
    {
      role: 'AGRONOMO',
      title: 'Agrônomo / Consultor Técnico',
      desc: 'Foco em análises de solo, recomendações de adubação, radar fitossanitário e CaféVision.',
    },
    {
      role: 'GERENTE',
      title: 'Gerente da Fazenda',
      desc: 'Acesso a lançamentos diários, controle de máquinas, estoques e mão de obra.',
    },
    {
      role: 'OPERADOR',
      title: 'Operador de Campo / Colhedor',
      desc: 'Interface simplificada para diário de voz, apontamento de atividades e registro de pragas.',
    },
    {
      role: 'INVESTIDOR',
      title: 'Investidor / Banco',
      desc: 'Visão executiva de saúde da fazenda, valoração patrimonial e retorno da safra.',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 pb-4 sm:pb-6 animate-fadeIn" id="admin-panel-module-root">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-sm font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Painel de Governança & Configurações
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-stone-100">Painel do Administrador</h1>
          <p className="text-base text-stone-400 mt-0.5">
            Gerencie perfis de acesso, sincronização no Firebase e modo de navegação da fazenda.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl bg-purple-950/80 border border-purple-800 text-purple-200 text-sm font-bold shadow-sm">
            Papel Atual: {user.role}
          </span>
        </div>
      </div>

      {/* Admin Subtabs */}
      <div className="flex items-center gap-2 bg-stone-900 p-2 rounded-2xl border border-stone-800 text-sm overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setActiveTab('PAPEIS')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'PAPEIS' ? 'bg-amber-600 text-stone-950 shadow-sm' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          Gestão de Perfis & Roles
        </button>

        <button
          onClick={() => setActiveTab('FIREBASE')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'FIREBASE' ? 'bg-amber-600 text-stone-950 shadow-sm' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          Sincronização Firebase
        </button>

        <button
          onClick={() => setActiveTab('SAFRAS')}
          className={`px-4 py-2.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'SAFRAS' ? 'bg-amber-600 text-stone-950 shadow-sm' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          Histórico de Safras
        </button>
      </div>

      {/* Content Panels */}
      {activeTab === 'PAPEIS' && (
        <div className="space-y-5">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
            <h2 className="font-bold text-stone-100 text-base flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-amber-400" />
              <span>Alternar Visão de Papel (Role-Based Access)</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-sm">
              {rolesList.map((r) => {
                const isActive = user.role === r.role;
                return (
                  <div
                    key={r.role}
                    onClick={() => setUserRole(r.role)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between card-hover-fx ${
                      isActive
                        ? 'bg-amber-950/40 border-amber-500/80 shadow-md ring-1 ring-amber-500/30'
                        : 'bg-stone-950 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-extrabold text-stone-100 text-sm">{r.title}</span>
                        {isActive && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                      </div>
                      <p className="text-stone-400 text-sm leading-relaxed font-medium">{r.desc}</p>
                    </div>

                    <button
                      onClick={() => setUserRole(r.role)}
                      className={`w-full mt-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-stone-950 font-extrabold shadow-sm'
                          : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                      }`}
                    >
                      {isActive ? 'Papel Ativo' : 'Ativar Este Papel'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mode Switcher (Produtor Familiar x Grande Fazenda AgTech) */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-3.5 text-sm">
            <h2 className="font-bold text-stone-100 text-sm">Modo de Interface da Fazenda</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                onClick={() => updatePropertyMode('FAMILIAR')}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer card-hover-fx ${
                  property.mode === 'FAMILIAR'
                    ? 'bg-amber-950/40 border-amber-500 text-amber-200 ring-1 ring-amber-500/30 shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="font-bold text-sm text-stone-100 mb-1">Modo Cafeicultura Familiar</div>
                <p className="text-sm text-stone-400 leading-relaxed font-medium">
                  Linguagem direta, foco no Diário de Voz, notas de insumos e resumo simplificado de custos.
                </p>
              </button>

              <button
                onClick={() => updatePropertyMode('EMPRESARIAL')}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer card-hover-fx ${
                  property.mode === 'EMPRESARIAL'
                    ? 'bg-amber-950/40 border-amber-500 text-amber-200 ring-1 ring-amber-500/30 shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="font-bold text-sm text-stone-100 mb-1">Modo Empresarial AgTech</div>
                <p className="text-sm text-stone-400 leading-relaxed font-medium">
                  DRE completo, centros de custo, telemetria de tratores, NDVI de satélite e simulação do Oráculo.
                </p>
              </button>
            </div>
          </div>

          {/* Theme Switcher (Modo Noite x Modo Dia) */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4 text-sm" id="admin-theme-setting-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-bold text-stone-100 text-sm flex items-center gap-2">
                  <span>Tema da Interface (Dia / Noite)</span>
                </h2>
                <p className="text-stone-400 text-sm mt-0.5">
                  Escolha o modo de visualização mais confortável para operação em campo sob o sol ou no escritório à noite.
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-bold self-start sm:self-auto ${theme === 'dark' ? 'bg-stone-800 text-amber-400 border border-stone-700' : 'bg-amber-100 text-amber-900 border border-amber-300'}`}>
                {theme === 'dark' ? '🌙 Modo Noite Ativo' : '☀️ Modo Dia Ativo'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <button
                onClick={() => setTheme('dark')}
                className={`p-5 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer card-hover-fx ${
                  theme === 'dark'
                    ? 'bg-amber-950/40 border-amber-500 text-stone-100 ring-1 ring-amber-500/40 shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className={`p-3 rounded-xl ${theme === 'dark' ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-stone-200">Modo Noite (Escuro)</div>
                  <p className="text-sm text-stone-400 mt-1 leading-relaxed font-medium">
                    Ideal para ambientes com baixa luminosidade, economiza bateria em telas OLED e reduz a fadiga visual.
                  </p>
                </div>
              </button>

              <button
                onClick={() => setTheme('light')}
                className={`p-5 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer card-hover-fx ${
                  theme === 'light'
                    ? 'bg-amber-950/40 border-amber-500 text-stone-100 ring-1 ring-amber-500/40 shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className={`p-3 rounded-xl ${theme === 'light' ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-stone-200">Modo Dia (Claro)</div>
                  <p className="text-sm text-stone-400 mt-1 leading-relaxed font-medium">
                    Alto contraste e clareza para leitura em celulares no cafezal sob incidência de luz solar direta.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'FIREBASE' && (
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4 text-sm">
          <h2 className="font-bold text-stone-100 text-base flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <span>Status da Conexão Firebase Firestore & Authentication</span>
          </h2>

          <div className="p-4 sm:p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="font-bold text-stone-200 text-sm">Estado da Conexão:</span>
              <span className="px-3 py-1 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold uppercase text-sm">
                Pronto para Firebase / Firestore
              </span>
            </div>

            <p className="text-stone-300 leading-relaxed font-medium">
              O CAFÉ OS está configurado para salvar e sincronizar todos os dados em tempo real na nuvem do Google Firebase. Quando ativado, seus lançamentos de diário, imagens do CaféVision e simulador permanecem gravados em banco noSQL persistente.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'SAFRAS' && (
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-3.5 text-sm">
          <h2 className="font-bold text-stone-100 text-base">Histórico de Safras Gravadas</h2>
          <div className="space-y-2.5">
            <div className="p-4 rounded-2xl bg-stone-950 border border-amber-500/40 flex justify-between items-center flex-wrap gap-2 card-hover-fx">
              <div>
                <span className="font-bold text-amber-400 text-sm">Safra 2025/2026 (Safra Atual)</span>
                <div className="text-stone-400 text-sm mt-0.5 font-medium">48.5 Hectares • Estimativa: 1.850 Sacas</div>
              </div>
              <span className="px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 font-bold text-sm">Em Curso</span>
            </div>

            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex justify-between items-center flex-wrap gap-2 opacity-85 card-hover-fx">
              <div>
                <span className="font-bold text-stone-200 text-sm">Safra 2024/2025 (Encerrada)</span>
                <div className="text-stone-400 text-sm mt-0.5 font-medium">Produção Final: 1.720 Sacas • Média R$ 1.150/sc</div>
              </div>
              <span className="px-3 py-1 rounded-md bg-stone-800 text-stone-400 font-bold text-sm">Concluída</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

