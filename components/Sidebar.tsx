
import React from 'react';
import { 
  LayoutDashboard, Users, UserCheck, DollarSign, 
  FileText, Calendar, ShoppingCart, Truck, 
  TrendingUp, Calculator, Wallet, PlayCircle, X, ChevronRight, User, Settings
} from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  activePage: Page;
  onPageChange: (page: Page) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, onPageChange, isOpen, onClose }) => {
  const menuItems = [
    { id: Page.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: Page.CUSTOMERS, label: 'Clientes', icon: Users },
    { id: 'score', label: 'Score de Clientes', icon: UserCheck },
    { id: Page.LOANS, label: 'Empréstimos', icon: DollarSign },
    { id: Page.REPORTS, label: 'Relatório de Empréstimos', icon: FileText },
    { id: 'calendar', label: 'Calendário de Cobranças', icon: Calendar },
    { id: 'sales', label: 'Vendas de Produtos', icon: ShoppingCart },
    { id: 'vehicles', label: 'Veículos Registrados', icon: Truck },
    { id: 'sales_rep', label: 'Rel. Vendas', icon: TrendingUp },
    { id: Page.SIMULATOR, label: 'Simulador', icon: Calculator },
    { id: 'accounts', label: 'Minhas Contas a Pagar', icon: Wallet },
    { id: 'lessons', label: 'Aulas do App', icon: PlayCircle },
    { id: Page.SETTINGS, label: 'Configurações', icon: Settings },
  ];

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 w-72 bg-[#1e293b] border-r border-slate-700 transform transition-transform duration-300 ease-in-out
    lg:relative lg:translate-x-0
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={onClose}
        />
      )}

      <aside className={sidebarClasses}>
        <div className="flex flex-col h-full">
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center">
                <span className="font-bold text-lg">ER</span>
              </div>
              <div>
                <h2 className="font-bold text-lg leading-tight">Empresta Rápido</h2>
                <p className="text-[10px] text-slate-400 font-medium">Gestão Financeira</p>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden p-2 hover:bg-slate-800 rounded-lg">
              <X size={20} />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div className="group cursor-pointer p-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-between transition-all">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <User size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">Meu Perfil</h3>
                    <p className="text-xs text-slate-500">Ver informações</p>
                  </div>
               </div>
               <ChevronRight size={16} className="text-slate-600" />
            </div>

            <div className="group cursor-pointer p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between transition-all">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-emerald-100">Funcionários</h3>
                    <p className="text-xs text-emerald-500/70">Cadastrar funcionários</p>
                  </div>
               </div>
               <ChevronRight size={16} className="text-emerald-500/50" />
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id as Page)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
                  ${activePage === item.id 
                    ? 'bg-sky-500/10 text-sky-400' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'}
                `}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-6 border-t border-slate-700">
            <p className="text-xs text-center text-slate-500">© 2024 Empresta Rápido</p>
          </div>
        </div>
      </aside>
    </>
  );
};
