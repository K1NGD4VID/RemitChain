export interface Worker {
  id: string;
  address: string;
  name: string;
  country: 'NG' | 'GH' | 'KE';
}

export interface Payroll {
  id: string;
  employerAddress: string;
  totalAmount: string;
  asset: string;
  status: 'pending' | 'completed' | 'failed';
}
