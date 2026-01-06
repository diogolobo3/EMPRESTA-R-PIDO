
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend, LineChart, Line, AreaChart, Area
} from 'recharts';

const evolutionData = [
  { name: 'Ago/25', emprestado: 5000, recebido: 3000 },
  { name: 'Set/25', emprestado: 4000, recebido: 2500 },
  { name: 'Out/25', emprestado: 3500, recebido: 3200 },
  { name: 'Nov/25', emprestado: 8000, recebido: 6000 },
  { name: 'Dez/25', emprestado: 2000, recebido: 1000 },
  { name: 'Jan/26', emprestado: 12000, recebido: 9000 },
];

const interestData = [
  { name: 'Ago/25', jurosMes: 100, jurosAcumulado: 100 },
  { name: 'Set/25', jurosMes: 150, jurosAcumulado: 250 },
  { name: 'Out/25', jurosMes: 120, jurosAcumulado: 370 },
  { name: 'Nov/25', jurosMes: 200, jurosAcumulado: 570 },
  { name: 'Jan/26', jurosMes: 1800, jurosAcumulado: 3000 },
];

export const FinancialCharts: React.FC = () => {
  return (
    <>
      <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700">
        <h3 className="font-semibold mb-6 text-slate-200">Evolução Financeira (Últimos 6 meses)</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={evolutionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="#64748b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `R$ ${value / 1000}k`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="emprestado" name="Emprestado" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="recebido" name="Recebido" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700">
        <h3 className="font-semibold mb-6 text-slate-200">Tendência de Juros Recebidos</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={interestData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="#64748b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `R$ ${value}`}
              />
              <Tooltip 
                 contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
              <Line 
                type="monotone" 
                dataKey="jurosMes" 
                name="Juros no Mês" 
                stroke="#f59e0b" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2 }} 
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="jurosAcumulado" 
                name="Juros Acumulado" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#10b981', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
};
