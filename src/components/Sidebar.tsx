/**
 * CAFÉ OS — Sidebar & Navigation Component
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  LayoutDashboard,
  Home,
  Map,
  BookOpen,
  Bot,
  DollarSign,
  CloudSun,
  Bug,
  Camera,
  Layers,
  Sprout,
  Droplets,
  Satellite,
  Plane,
  TrendingUp,
  Shovel,
  Flame,
  Award,
  Package,
  Users,
  Truck,
  LineChart,
  FileText,
  Bell,
  Sparkles,
  Settings,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
} from 'lucide-react';

interface ModuleItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
  flagKey?: string;
}

interface ModuleGroup {
  title: string;
  items: ModuleItem[];
}

export interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen = false, onCloseMobile }) => {
  const { activeModule, setActiveModule, theme, toggleTheme } = useFarm();
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const moduleGroups: ModuleGroup[] = [
    {
      title: 'Central de Inteligência',
      items: [
        { id: 'dashboard', label: 'Dashboard Central', icon: LayoutDashboard },
        { id: 'fazenda', label: 'Propriedade / Fazenda', icon: Home },
        { id: 'talhoes', label: 'Talhões e Mapa', icon: Map, badge: '4 Talhões' },
        { id: 'diario', label: 'Diário Inteligente', icon: BookOpen, badge: 'IA' },
        { id: 'ia', label: 'Agente Café IA', icon: Bot, badge: 'Chat' },
      ],
    },
    {
      title: 'Gestão Financeira & Operações',
      items: [
        { id: 'financeiro', label: 'Inteligência Financeira', icon: DollarSign },
        { id: 'comercial', label: 'Inteligência Comercial', icon: LineChart },
        { id: 'estoque', label: 'Gestão de Estoque', icon: Package },
        { id: 'maodeobra', label: 'Mão de Obra e Eito', icon: Users },
        { id: 'maquinas', label: 'Máquinas e Frota', icon: Truck },
      ],
    },
    {
      title: 'Agronomia & Monitoramento',
      items: [
        { id: 'clima', label: 'Radar Climático', icon: CloudSun },
        { id: 'fitossanidade', label: 'Radar Fitossanitário', icon: Bug, badge: 'Alerta' },
        { id: 'cafevision', label: 'CaféVision (Visão IA)', icon: Camera, badge: 'Foto' },
        { id: 'solo', label: 'Análise de Solo', icon: Layers },
        { id: 'adubacao', label: 'Adubação & Nutrição', icon: Sprout },
        { id: 'irrigacao', label: 'Água e Irrigação', icon: Droplets },
        { id: 'satelite', label: 'Satélite (NDVI)', icon: Satellite },
        { id: 'drones', label: 'Mapeamento Drones', icon: Plane },
      ],
    },
    {
      title: 'Safra & Gêmeo Digital',
      items: [
        { id: 'previsao', label: 'Previsão de Safra', icon: TrendingUp },
        { id: 'colheita', label: 'Operação Colheita', icon: Shovel },
        { id: 'poscolheita', label: 'Pós-Colheita e Secagem', icon: Flame },
        { id: 'qualidade', label: 'Qualidade do Café (SCA)', icon: Award },
        { id: 'oraculo', label: 'Oráculo / Gêmeo Digital', icon: Sparkles, badge: 'What-If' },
      ],
    },
    {
      title: 'Sistema & Relatórios',
      items: [
        { id: 'relatorios', label: 'Relatórios Executivos', icon: FileText },
        { id: 'alertas', label: 'Central de Alertas', icon: Bell },
        { id: 'admin', label: 'Administração & Flags', icon: Settings },
      ],
    },
  ];

  const toggleGroup = (title: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleSelectModule = (id: string) => {
    setActiveModule(id);
    if (onCloseMobile) onCloseMobile();
  };

  const renderModuleGroups = () => (
    <div className="space-y-4">
      {moduleGroups.map((group) => {
        const isCollapsed = collapsedGroups[group.title];
        return (
          <div key={group.title} className="space-y-1">
            <button
              onClick={() => toggleGroup(group.title)}
              className="w-full flex items-center justify-between px-2 py-1 text-sm font-bold tracking-wider uppercase text-stone-500 hover:text-amber-400 transition-colors"
            >
              <span>{group.title}</span>
              {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            {!isCollapsed && (
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectModule(item.id)}
                      id={`nav-item-${item.id}`}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-amber-600/15 text-amber-300 font-semibold border border-amber-500/30 shadow-sm'
                          : 'text-stone-300 hover:bg-stone-800/80 hover:text-stone-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-400' : 'text-stone-400'}`} />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-amber-500 text-stone-950'
                              : 'bg-stone-800 text-stone-400 border border-stone-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside id="desktop-sidebar" className="hidden lg:flex flex-col justify-between w-64 bg-stone-900 border-r border-stone-800 shrink-0 h-[calc(100vh-57px)] sticky top-[57px] overflow-y-auto custom-scrollbar p-3 text-stone-300 select-none">
        <div>
          {renderModuleGroups()}
        </div>

        {/* Theme Switcher Widget in Desktop Sidebar */}
        <div className="pt-4 border-t border-stone-800/80 mt-6 space-y-2">
          <div className="flex items-center justify-between text-sm font-medium text-stone-400 px-1">
            <span>Aparência</span>
            <span className="font-bold text-amber-400">{theme === 'dark' ? 'Modo Noite' : 'Modo Dia'}</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-950/60 border border-stone-800" id="desktop-theme-segmented-control">
            <button
              onClick={() => theme !== 'dark' && toggleTheme()}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-stone-800 text-amber-300 shadow-sm border border-stone-700/60'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Noite</span>
            </button>
            <button
              onClick={() => theme !== 'light' && toggleTheme()}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                theme === 'light'
                  ? 'bg-amber-500 text-stone-950 shadow-sm font-bold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Dia</span>
            </button>
          </div>

          <div className="text-center text-sm text-stone-500 pt-1">
            CAFÉ OS • Conselheiro Pena (MG)
          </div>
        </div>
      </aside>

      {/* Mobile Drawer (Slide-over) */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />

          {/* Drawer content */}
          <div className="relative w-80 max-w-[85vw] bg-stone-900 border-r border-stone-800 h-full p-4 overflow-y-auto custom-scrollbar flex flex-col justify-between z-10 shadow-2xl animate-slideRight">
            <div>
              <div className="flex items-center justify-between border-b border-stone-800 pb-3 mb-4">
                <div className="font-extrabold text-amber-300 text-sm tracking-wide uppercase">
                  Módulos CAFÉ OS
                </div>
                <button
                  onClick={onCloseMobile}
                  className="p-1.5 rounded-lg bg-stone-800 text-stone-400 hover:text-stone-100"
                >
                  ✕
                </button>
              </div>

              {renderModuleGroups()}
            </div>

            <div className="pt-4 border-t border-stone-800 mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm font-medium text-stone-300">
                <span>Tema da Interface:</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-semibold border border-stone-700 transition-colors"
                >
                  {theme === 'dark' ? (
                    <>
                      <Moon className="w-3.5 h-3.5 text-amber-300" />
                      <span>Modo Noite</span>
                    </>
                  ) : (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-500" />
                      <span className="text-amber-700">Modo Dia</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-center text-sm text-stone-500">
                CAFÉ OS • Conselheiro Pena (MG)
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav id="mobile-bottom-nav" className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-stone-900/95 backdrop-blur border-t border-stone-800 py-1.5 px-2 pb-[max(0.375rem,env(safe-area-inset-bottom))] flex items-center justify-around text-stone-400 text-xs">
        <button
          onClick={() => {
            setActiveModule('dashboard');
            if (onCloseMobile) onCloseMobile();
          }}
          className={`flex flex-col items-center gap-1 p-1 rounded-lg ${activeModule === 'dashboard' ? 'text-amber-400 font-bold' : 'hover:text-stone-200'}`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => {
            setActiveModule('talhoes');
            if (onCloseMobile) onCloseMobile();
          }}
          className={`flex flex-col items-center gap-1 p-1 rounded-lg ${activeModule === 'talhoes' ? 'text-amber-400 font-bold' : 'hover:text-stone-200'}`}
        >
          <Map className="w-5 h-5" />
          <span>Talhões</span>
        </button>

        <button
          onClick={() => {
            setActiveModule('diario');
            if (onCloseMobile) onCloseMobile();
          }}
          className={`flex flex-col items-center gap-1 p-1 rounded-lg ${activeModule === 'diario' ? 'text-amber-400 font-bold' : 'hover:text-stone-200'}`}
        >
          <BookOpen className="w-5 h-5 text-amber-500" />
          <span>Diário</span>
        </button>

        <button
          onClick={() => {
            setActiveModule('ia');
            if (onCloseMobile) onCloseMobile();
          }}
          className={`flex flex-col items-center gap-1 p-1 rounded-lg ${activeModule === 'ia' ? 'text-amber-400 font-bold' : 'hover:text-stone-200'}`}
        >
          <Bot className="w-5 h-5 text-amber-400 animate-pulse" />
          <span>Café IA</span>
        </button>

        <button
          onClick={onCloseMobile}
          className="flex flex-col items-center gap-1 p-1 rounded-lg hover:text-stone-200 text-stone-300"
        >
          <FileText className="w-5 h-5" />
          <span>Menu</span>
        </button>
      </nav>
    </>
  );
};
