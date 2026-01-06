
import React from 'react';
// Added FileText to the imports from lucide-react to fix the error on line 101
import { Search, Filter, ArrowUpRight, AlertTriangle, FileText } from 'lucide-react';

interface LoansListProps {
  type: 'all' | 'late';
}

const mockLoans = [
  { name: 'TIAGO K4', status: 'Em Atraso', amount: 'R$ 125,00', detail: '2 dias em atraso', isLate: true },
  { name: 'ELTON BABU', status: 'Em Atraso', amount: 'R$ 1.500,00', detail: '1 dia em atraso', isLate: true },
  { name: 'KAROL BITAO', status: 'Em Atraso', amount: 'R$ 1.275,00', detail: '6 dias em atraso', isLate: true },
  { name: 'CÂNDIDA IRMÃ SANDRA UBER', status: 'Em Atraso', amount: 'R$ 950,00', detail: '7 dias em atraso', isLate: true },
  { name: 'SABRINA RJ', status: 'Pendente', amount: 'R$ 875,00', detail: 'Vence em 05/02/2026', isLate: false },
  { name: 'MARDEM', status: 'Pendente', amount: 'R$ 500,00', detail: 'Vence em 05/05/2026', isLate: false },
  { name: 'ELIZÂNGELA/ LELEKO', status: 'Pendente', amount: 'R$ 375,00', detail: 'Vence em 04/02/2026', isLate: false },
  { name: 'RIAN/ BECO', status: 'Pendente', amount: 'R$ 1.500,00', detail: 'Vence em 03/02/2026', isLate: false },
  { name: 'MARTA JOSIMO', status: 'Pendente', amount: 'R$ 600,00', detail: 'Vence em 02/02/2026', isLate: false },
];

export const LoansList: React.FC<LoansListProps> = ({ type }) => {
  const filteredLoans = type === 'late' ? mockLoans.filter(l => l.isLate) : mockLoans;
  const title = type === 'late' ? 'Em Atraso' : 'Todos os Empréstimos';

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            {type === 'late' && <AlertTriangle size={20} className="text-rose-500" />}
            <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
            {type === 'late' && (
              <span className="bg-rose-500/10 text-rose-500 px-2 py-0.5 rounded-full text-xs font-bold border border-rose-500/20">
                {filteredLoans.length}
              </span>
            )}
          </div>
          <p className="text-slate-400">Gerencie os fluxos de crédito do sistema</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Buscar por nome..." 
              className="w-full bg-[#1e293b] border border-slate-700 rounded-xl py-2 pl-10 pr-4 text-sm focus:border-sky-500 outline-none transition-colors"
            />
          </div>
          <button className="p-2 bg-[#1e293b] border border-slate-700 rounded-xl text-slate-400 hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLoans.map((loan, idx) => (
          <div 
            key={idx} 
            className={`
              p-5 rounded-2xl border transition-all duration-200 cursor-pointer group
              ${loan.isLate 
                ? 'bg-rose-500/5 border-rose-500/20 hover:border-rose-500/40' 
                : 'bg-[#1e293b] border-slate-700 hover:border-slate-500'}
            `}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-slate-100 group-hover:text-white transition-colors uppercase">{loan.name}</h4>
                <p className={`text-xs mt-1 ${loan.isLate ? 'text-rose-400' : 'text-slate-500'}`}>
                  {loan.detail}
                </p>
              </div>
              <button className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-600 hover:text-slate-300 transition-colors">
                <ArrowUpRight size={16} />
              </button>
            </div>
            
            <div className="flex items-end justify-between">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Valor total</p>
                <p className={`text-xl font-bold ${loan.isLate ? 'text-rose-500' : 'text-slate-200'}`}>
                  {loan.amount}
                </p>
              </div>
              <span className={`
                text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider border
                ${loan.isLate 
                  ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' 
                  : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}
              `}>
                {loan.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredLoans.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 bg-[#1e293b]/50 border-2 border-dashed border-slate-700 rounded-3xl">
          <FileText size={48} className="text-slate-600 mb-4" />
          <p className="text-slate-400 font-medium">Nenhum registro encontrado</p>
        </div>
      )}
    </div>
  );
};
