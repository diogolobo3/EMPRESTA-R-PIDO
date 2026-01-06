
import React from 'react';
import { 
  FileText, DollarSign, Calendar, AlertTriangle, 
  ArrowUpRight, Users, Briefcase, Car, TrendingUp 
} from 'lucide-react';
import { StatCard } from './StatCard';
import { FinancialCharts } from './Charts';
import { Page } from '../types';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-slate-400">Visão geral do seu sistema financeiro</p>
      </header>

      {/* Week Summary */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={20} className="text-emerald-500" />
          <h3 className="text-lg font-semibold">Resumo da Semana</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            label="Contratos" 
            value="69" 
            subtitle="esta semana" 
            icon={<FileText size={20} className="text-emerald-500" />}
          />
          <StatCard 
            label="Recebido" 
            value="R$ 475,00" 
            subtitle="esta semana" 
            icon={<DollarSign size={20} className="text-emerald-500" />}
            valueColor="text-emerald-500"
          />
          <StatCard 
            label="Vence Hoje" 
            value="0" 
            subtitle="cobranças" 
            icon={<Calendar size={20} className="text-amber-500" />}
            valueColor="text-amber-500"
          />
          <StatCard 
            label="Em Atraso" 
            value="6" 
            subtitle="total" 
            icon={<AlertTriangle size={20} className="text-rose-500" />}
            valueColor="text-rose-500"
            onClick={() => onNavigate(Page.LATE_PAYMENTS)}
          />
        </div>
      </section>

      {/* General Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Empréstimos" 
          value="152" 
          subtitle="+69 esta semana" 
          icon={<DollarSign size={20} className="text-emerald-500" />}
        />
        <StatCard 
          label="Produtos" 
          value="0" 
          subtitle="+0 esta semana" 
          icon={<Briefcase size={20} className="text-sky-500" />}
        />
        <StatCard 
          label="Veículos" 
          value="0" 
          subtitle="+0 esta semana" 
          icon={<Car size={20} className="text-orange-500" />}
        />
        <StatCard 
          label="Contratos" 
          value="0" 
          subtitle="+0 esta semana" 
          icon={<FileText size={20} className="text-purple-500" />}
        />
      </section>

      {/* Financial Overview Tiles */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center">
              <Calendar size={20} />
            </div>
          </div>
          <p className="text-sm text-slate-400">Pendente</p>
          <h4 className="text-2xl font-bold mt-1">R$ 100.950,75</h4>
          <p className="text-xs text-slate-500 mt-1">falta receber</p>
        </div>

        <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-rose-500/10 text-rose-500 rounded-xl flex items-center justify-center">
              <AlertTriangle size={20} />
            </div>
            <ArrowUpRight size={16} className="text-slate-600" />
          </div>
          <p className="text-sm text-slate-400">Atrasados</p>
          <h4 className="text-2xl font-bold mt-1">6</h4>
          <p className="text-xs text-slate-500 mt-1">contratos</p>
        </div>

        <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-sky-500/10 text-sky-500 rounded-xl flex items-center justify-center">
              <Users size={20} />
            </div>
          </div>
          <p className="text-sm text-slate-400">Clientes</p>
          <h4 className="text-2xl font-bold mt-1">144</h4>
          <p className="text-xs text-slate-500 mt-1">cadastrados</p>
        </div>
      </section>

      {/* Bottom Summary Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard 
          label="A Receber" 
          value="R$ 116.579,50" 
          subtitle="com juros" 
          icon={<TrendingUp size={20} className="text-sky-500" />}
          valueColor="text-sky-400"
        />
        <StatCard 
          label="Recebido" 
          value="R$ 9.525,00" 
          subtitle="total histórico" 
          icon={<DollarSign size={20} className="text-emerald-500" />}
          valueColor="text-emerald-500"
        />
      </section>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <FinancialCharts />
      </div>

      {/* Quick Action List Preview */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-lg">Empréstimos Recentes</h3>
          <button 
            onClick={() => onNavigate(Page.LOANS)}
            className="text-sm text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
          >
            Ver todos <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="space-y-3">
          {[
            { name: 'SABRINA RJ', date: '05/02/2026', amount: 'R$ 875,00', status: 'Pendente' },
            { name: 'MARDEM', date: '05/05/2026', amount: 'R$ 500,00', status: 'Pendente' },
            { name: 'ELIZÂNGELA/ LELEKO', date: '04/02/2026', amount: 'R$ 375,00', status: 'Pendente' }
          ].map((loan, idx) => (
            <div key={idx} className="bg-[#0f172a] p-4 rounded-xl border border-slate-700 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-200">{loan.name}</h4>
                <p className="text-xs text-slate-500">Vence em {loan.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-200">{loan.amount}</p>
                <span className="text-[10px] px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full">
                  {loan.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
