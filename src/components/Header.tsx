/**
 * CAFÉ OS — Header Component
 * Responsive navigation bar with Firebase Cloud Sync, location reconfiguration & Dia/Noite theme toggle
 */

import React, { useState, useRef, useEffect } from 'react';
import { useFarm } from '../context/FarmContext';
import {
  Coffee,
  Bell,
  Wifi,
  WifiOff,
  Sparkles,
  CloudSun,
  ShieldCheck,
  ChevronDown,
  PlusCircle,
  Sun,
  Moon,
  Cloud,
  CheckCircle2,
  RefreshCw,
  User,
  Database,
  MapPin,
  Compass
} from 'lucide-react';
import { UserRole } from '../types';
import { AuthModal } from './AuthModal';
import { ReconfigureFarmModal } from './ReconfigureFarmModal';

export interface HeaderProps {
  onToggleMobileMenu?: () => void;
}

export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= 12 && hour < 18) return 'Boa tarde';
  if (hour >= 18 || hour < 5) return 'Boa noite';
  return 'Bom dia';
};

export const Header: React.FC<HeaderProps> = ({ onToggleMobileMenu }) => {
  const {
    property,
    user,
    firebaseUser,
    syncStatus,
    isAuthModalOpen,
    setIsAuthModalOpen,
    isReconfigureModalOpen,
    setIsReconfigureModalOpen,
    setUserRole,
    alerts,
    weather,
    isOffline,
    setActiveModule,
    theme,
    toggleTheme,
  } = useFarm();

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const unreadAlerts = alerts.filter((a) => !a.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const rolesList: { role: UserRole; label: string }[] = [
    { role: 'PROPRIETARIO', label: 'Proprietário' },
    { role: 'GERENTE', label: 'Gerente da Fazenda' },
    { role: 'TECNICO', label: 'Eng. Agrônomo / Técnico' },
    { role: 'TRABALHADOR', label: 'Operador de Eito' },
    { role: 'CONSULTOR', label: 'Consultor Agrícola' },
    { role: 'ADMIN', label: 'Administrador SaaS' },
  ];

  return (
    <>
      <header
        id="header-root"
        className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md border-b border-stone-800 text-stone-100 px-3 sm:px-5 py-2.5 shadow-sm transition-colors"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Hamburger (Mobile) + Brand Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-xl bg-stone-800/90 hover:bg-stone-750 text-stone-300 hover:text-amber-400 border border-stone-700/80 transition-colors cursor-pointer shrink-0 active:scale-95"
              title="Abrir Menu Lateral"
              aria-label="Abrir Menu de Navegação"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <button
              onClick={() => setActiveModule('dashboard')}
              className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none shrink-0"
              id="brand-logo-button"
              title="Ir para o Painel Principal"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 flex items-center justify-center shadow-md shadow-amber-900/20 ring-1 ring-amber-500/30 group-hover:scale-105 transition-transform shrink-0">
                <Coffee className="w-4 h-4 sm:w-5 sm:h-5 text-amber-200" />
              </div>
              <div className="shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm sm:text-base tracking-tight text-amber-500 whitespace-nowrap">CAFÉ OS</span>
                  <span className="hidden sm:inline-flex text-[10px] uppercase font-extrabold tracking-wider px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                    RADAR IA
                  </span>
                </div>
                <p className="hidden sm:block text-[11px] text-stone-400 font-medium truncate max-w-[130px] md:max-w-[200px]">
                  <span className="text-amber-400/90 font-semibold">{getGreeting()}</span> • {property.name}
                </p>
              </div>
            </button>
          </div>

          {/* Right Section: Actions & Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Location & GPS Quick Config Button (Hidden on tiny mobile to preserve header breathing room; available in dashboard/menu) */}
            <button
              onClick={() => setIsReconfigureModalOpen(true)}
              id="location-header-pill"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-stone-800/80 hover:bg-stone-750 border border-stone-700/70 text-xs font-bold text-stone-200 transition-colors cursor-pointer shrink-0"
              title="Clique para alterar ou reconfigurar o município da fazenda"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="hidden md:inline truncate max-w-[120px]">{property.location}</span>
              <span className="md:hidden truncate">{property.municipality || 'Local'}</span>
            </button>

            {/* Weather Quick Pill (Large Screens) */}
            <button
              onClick={() => setActiveModule('clima')}
              id="weather-header-pill"
              className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-800/80 hover:bg-stone-750 border border-stone-700/70 text-xs transition-colors cursor-pointer"
            >
              <CloudSun className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="text-left leading-tight">
                <div className="font-semibold text-stone-200">{weather.tempC}°C</div>
                <div className="text-[11px] text-stone-400">Risco: <span className="text-amber-400 font-medium">{weather.waterRisk}</span></div>
              </div>
            </button>

            {/* Cloud Sync / Firebase Button */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              id="cloud-sync-header-button"
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer shadow-sm active:scale-95 shrink-0 ${
                syncStatus === 'synced'
                  ? 'bg-emerald-950/40 hover:bg-emerald-900/50 border-emerald-800/60 text-emerald-400'
                  : syncStatus === 'syncing'
                  ? 'bg-amber-950/40 hover:bg-amber-900/50 border-amber-800/60 text-amber-300'
                  : 'bg-stone-800/90 hover:bg-stone-750 border-stone-700 text-stone-300'
              }`}
              title="Status da Nuvem Firebase Firestore"
            >
              {syncStatus === 'syncing' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
              ) : (
                <Cloud className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span className="hidden md:inline">
                {firebaseUser && !firebaseUser.isAnonymous ? 'Nuvem Conectada' : 'Nuvem Firestore'}
              </span>
              <div className={`w-2 h-2 rounded-full ${syncStatus === 'synced' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            </button>

            {/* Connection Status */}
            {isOffline ? (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-950/80 text-red-300 border border-red-800 text-xs font-semibold animate-pulse" id="offline-badge">
                <WifiOff className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="hidden sm:inline">Offline</span>
              </div>
            ) : null}

            {/* Ask AI Action (Desktop & Tablet) */}
            <button
              onClick={() => setActiveModule('ia')}
              id="ask-ia-header-button"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shadow-md shadow-amber-600/20 ring-1 ring-amber-400/40 transition-all cursor-pointer shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 fill-stone-950 shrink-0" />
              <span>Perguntar à IA</span>
            </button>

            {/* Quick Diary Button (Desktop) */}
            <button
              onClick={() => setActiveModule('diario')}
              id="add-entry-header-button"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-800/90 hover:bg-stone-750 text-stone-200 text-xs font-semibold border border-stone-700/80 transition-colors cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Novo Registro</span>
            </button>

            {/* Day / Night Theme Toggle */}
            <button
              onClick={toggleTheme}
              id="theme-toggle-header-button"
              className="flex items-center justify-center p-2 sm:px-3 sm:py-1.5 rounded-xl bg-stone-800/90 hover:bg-stone-750 border border-stone-700/80 text-stone-200 text-xs font-semibold transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95 shrink-0"
              title={theme === 'dark' ? 'Mudar para Modo Dia (Claro)' : 'Mudar para Modo Noite (Escuro)'}
              aria-label="Alternar interface entre Dia e Noite"
            >
              {theme === 'dark' ? (
                <>
                  <Moon className="w-4 h-4 text-amber-300 fill-amber-300/20 shrink-0" />
                  <span className="hidden sm:inline ml-1.5">Noite</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                  <span className="hidden sm:inline ml-1.5 text-amber-700 font-bold">Dia</span>
                </>
              )}
            </button>

            {/* Notifications Bell */}
            <button
              onClick={() => setActiveModule('alertas')}
              id="notifications-header-button"
              className="relative p-2 rounded-xl bg-stone-800/90 hover:bg-stone-750 border border-stone-700/80 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer shrink-0 active:scale-95"
              title="Alertas da Fazenda"
              aria-label="Alertas da Fazenda"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-red-500 text-white font-extrabold text-xs flex items-center justify-center animate-bounce shadow-sm">
                  {unreadAlerts}
                </span>
              )}
            </button>

            {/* Role Selector Dropdown */}
            <div className="relative" ref={dropdownRef} id="user-role-dropdown-container">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                id="user-role-dropdown-button"
                className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-stone-800/90 hover:bg-stone-750 border border-stone-700/80 text-stone-200 text-xs font-semibold transition-colors cursor-pointer active:scale-95"
                title={`Perfil: ${user.role}`}
              >
                <div className="w-6 h-6 sm:w-5 sm:h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 border border-amber-500/30">
                  {(user?.displayName || 'P').charAt(0).toUpperCase()}
                </div>
                <span className="hidden lg:inline font-bold text-stone-100">{user?.displayName || 'Usuário'}</span>
                <span className="hidden sm:inline text-[11px] px-1.5 py-0.5 rounded-md bg-amber-950/80 text-amber-300 border border-amber-800/60 font-bold uppercase">
                  {user.role}
                </span>
                <ChevronDown className="w-3 h-3 text-stone-400 shrink-0" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-stone-900 border border-stone-800 shadow-2xl py-2 z-50 text-xs animate-fadeIn">
                  <div className="px-3.5 py-2.5 border-b border-stone-800">
                    <div className="text-[11px] font-extrabold text-amber-400 uppercase tracking-wider mb-0.5">{getGreeting()},</div>
                    <div className="font-bold text-stone-100 text-sm">{user.displayName}</div>
                    <div className="text-stone-400 text-xs truncate mt-0.5">{user.email}</div>
                    
                    <button
                      onClick={() => {
                        setRoleDropdownOpen(false);
                        setIsReconfigureModalOpen(true);
                      }}
                      className="mt-2 w-full py-1.5 px-2.5 rounded-xl bg-stone-800 hover:bg-stone-750 border border-stone-700 text-stone-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>Alterar Localização da Fazenda</span>
                    </button>

                    <button
                      onClick={() => {
                        setRoleDropdownOpen(false);
                        setIsAuthModalOpen(true);
                      }}
                      className="mt-2 w-full py-1.5 px-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Cloud className="w-3.5 h-3.5" />
                      <span>Gerenciar Conta & Nuvem</span>
                    </button>

                    <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-400 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>Perfil Atual: {user.role}</span>
                    </div>
                  </div>

                  <div className="py-1">
                    <p className="px-3.5 py-1.5 text-[11px] font-bold uppercase text-stone-500 tracking-wider">Alternar Papel de Acesso</p>
                    {rolesList.map((item) => (
                      <button
                        key={item.role}
                        onClick={() => {
                          setUserRole(item.role);
                          setRoleDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 flex items-center justify-between hover:bg-stone-800 transition-colors cursor-pointer ${
                          user.role === item.role ? 'bg-amber-500/10 text-amber-400 font-bold' : 'text-stone-300'
                        }`}
                      >
                        <span className="font-medium text-xs">{item.label}</span>
                        <span className="text-[10px] text-stone-500 font-mono">[{item.role}]</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Cloud & Authentication Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      {/* Location & Farm Reconfiguration Modal */}
      <ReconfigureFarmModal isOpen={isReconfigureModalOpen} onClose={() => setIsReconfigureModalOpen(false)} />
    </>
  );
};
