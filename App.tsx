
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { LoansList } from './components/LoansList';
import { Page } from './types';
import { Menu, Bell, User, Search, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case Page.DASHBOARD:
        return <Dashboard onNavigate={setActivePage} />;
      case Page.LOANS:
        return <LoansList type="all" />;
      case Page.LATE_PAYMENTS:
        return <LoansList type="late" />;
      case Page.SETTINGS:
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <header>
              <h2 className="text-3xl font-bold tracking-tight">Configurações</h2>
              <p className="text-slate-400">Gerencie as preferências e configurações do sistema</p>
            </header>
            <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4 border border-slate-700">
                <Settings size={32} className="text-slate-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Página em Construção</h3>
              <p className="text-slate-500 max-w-md">Estamos trabalhando para trazer as melhores opções de personalização para sua conta Empresta Rápido.</p>
            </div>
          </div>
        );
      default:
        return <Dashboard onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex overflow-hidden">
      {/* Sidebar - Desktop */}
      <Sidebar 
        activePage={activePage} 
        onPageChange={(page) => {
          setActivePage(page);
          setIsSidebarOpen(false);
        }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-[#1e293b] border-b border-slate-700 flex items-center justify-between px-4 lg:px-8 shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-slate-700 rounded-lg lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">ER</span>
              </div>
              <h1 className="text-lg font-bold tracking-tight hidden sm:block">Empresta Rápido</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex items-center bg-[#0f172a] rounded-full px-3 py-1.5 border border-slate-700 focus-within:border-sky-500 transition-colors">
              <Search size={16} className="text-slate-500" />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                className="bg-transparent border-none outline-none text-sm ml-2 w-48 text-slate-200"
              />
            </div>
            
            <button className="relative p-2 hover:bg-slate-700 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-[10px] flex items-center justify-center rounded-full font-bold">9+</span>
            </button>
            
            <button className="flex items-center gap-2 p-1 pl-1 pr-3 hover:bg-slate-700 rounded-full border border-slate-700">
              <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center">
                <User size={18} />
              </div>
              <span className="text-sm font-medium hidden sm:block">Admin</span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
