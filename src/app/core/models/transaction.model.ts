export type TransactionType = 'INCOME' | 'EXPENSE';
export type PropertyId = 'earthy-escape' | 'millennium-farm';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  propertyId: PropertyId;
  description: string;
}