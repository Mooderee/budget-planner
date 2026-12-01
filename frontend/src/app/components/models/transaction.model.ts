export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
}

export interface TransactionRequest {
  description: string;
  amount: number;
  type: TransactionType;
}

export interface TransactionResponse {
  id: number;
  description: string;
  amount: number;
  type: TransactionType;
}

export interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
