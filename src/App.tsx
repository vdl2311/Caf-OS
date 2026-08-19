/**
 * CAFÉ OS — Radar Café IA
 * Main Layout & Routing Container
 */

import React, { useState } from 'react';
import { FarmProvider, useFarm } from './context/FarmContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { OnboardingWizard } from './components/OnboardingWizard';
import { DashboardModule } from './components/DashboardModule';
import { FarmPlotsModule } from './components/FarmPlotsModule';
import { SmartDiaryModule } from './components/SmartDiaryModule';
import { CafeIAChatModule } from './components/CafeIAChatModule';
import { FinanceModule } from './components/FinanceModule';
import { WeatherPestModule } from './components/WeatherPestModule';
import { CafeVisionModule } from './components/CafeVisionModule';
import { OracleModule } from './components/OracleModule';
import { AdminPanelModule } from './components/AdminPanelModule';
import { AlertsModule } from './components/AlertsModule';
import { AgroTechModules } from './components/AgroTechModules';

const MainAppContent: React.FC = () => {
  const { onboardingCompleted, activeModule, theme } = useFarm();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If onboarding not completed, render Onboarding Wizard
  if (!onboardingCompleted) {
    return <OnboardingWizard />;
  }

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardModule />;
      case 'talhoes':
      case 'satelite':
      case 'fazenda':
        return <FarmPlotsModule />;
      case 'diario':
        return <SmartDiaryModule />;
      case 'ia':
        return <CafeIAChatModule />;
      case 'financeiro':
        return <FinanceModule />;
      case 'clima':
      case 'fitossanidade':
        return <WeatherPestModule />;
      case 'vision':
        return <CafeVisionModule />;
      case 'oraculo':
        return <OracleModule />;
      case 'admin':
        return <AdminPanelModule />;
      case 'alertas':
        return <AlertsModule />;
      default:
        return <AgroTechModules moduleKey={activeModule} />;
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-stone-950 text-stone-100'} font-sans selection:bg-amber-500 selection:text-stone-950 flex flex-col transition-colors duration-200`}>
      {/* Top Header Navigation */}
      <Header onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)} />

      <div className={`flex-1 flex max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 ${activeModule === 'ia' ? 'py-1 sm:py-3 pb-16 lg:pb-6' : 'py-3 sm:py-5 pb-16 lg:pb-6'} gap-4 sm:gap-6 overflow-x-hidden min-h-0`}>
        {/* Responsive Sidebar */}
        <Sidebar mobileOpen={mobileMenuOpen} onCloseMobile={() => setMobileMenuOpen(false)} />

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 max-w-full flex flex-col">
          {renderActiveModule()}
        </main>
      </div>

      {/* Footer Branding (Visible on desktop; on mobile the bottom navigation bar is active) */}
      <footer className={`hidden lg:block border-t ${theme === 'light' ? 'border-slate-200 bg-white text-slate-600' : 'border-stone-900 bg-stone-950/80 text-stone-500'} py-3 text-center text-xs font-medium transition-colors duration-200`}>
        <div className="max-w-7xl mx-auto px-4 flex flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`font-extrabold ${theme === 'light' ? 'text-slate-800' : 'text-stone-300'}`}>CAFÉ OS — Radar Café IA</span>
            <span>• Plataforma SaaS Agro-Sustentável</span>
          </div>
          <div>Conselheiro Pena — Vale do Rio Doce • MG</div>
        </div>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <FarmProvider>
      <MainAppContent />
    </FarmProvider>
  );
}

export default App;
