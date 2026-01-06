
export enum Page {
  DASHBOARD = 'dashboard',
  CUSTOMERS = 'customers',
  LOANS = 'loans',
  LATE_PAYMENTS = 'late_payments',
  REPORTS = 'reports',
  SIMULATOR = 'simulator',
  SETTINGS = 'settings'
}

export interface Loan {
  id: string;
  customerName: string;
  amount: number;
  dueDate: string;
  status: 'Pendente' | 'Pago' | 'Em Atraso';
  daysLate?: number;
}

export interface Stat {
  label: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  icon: string;
}
