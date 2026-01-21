import { Injectable, inject, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Transaction } from '../models/transaction.model';
import { StateService } from './state';

interface FinancialTotals {
  income: number;
  expense: number;
  balance: number;
}

@Injectable({ providedIn: 'root' })
export class FinanceService {
  private http = inject(HttpClient);
  private state = inject(StateService);
  private apiUrl = 'http://localhost:3000/transactions';

  // Writable signal holding atyll transactions, start emp
  private allTransactions = signal<Transaction[]>([]);

  constructor() {
    this.loadAll();
  }

  private loadAll() {
    this.http.get<Transaction[]>(this.apiUrl).subscribe(data => {
      this.allTransactions.set(data);
    });
  }

  // Filtered transactions based on active property
  filteredTransactions = computed(() => {
    const activeId = this.state.activeProperty();
    const data = this.allTransactions() ?? [];
    if (activeId === 'all') return data;
    return data.filter((t: Transaction) => t.propertyId === activeId);
  });

  // Totals calculation with explicit types
  totals = computed<FinancialTotals>(() => {
    return this.filteredTransactions().reduce((acc: FinancialTotals, curr: Transaction) => {
      if (curr.type === 'INCOME') acc.income += curr.amount;
      if (curr.type === 'EXPENSE') acc.expense += curr.amount;
      acc.balance = acc.income - acc.expense;
      return acc;
    }, { income: 0, expense: 0, balance: 0 });
  });

  // Comparison Helper: Get totals for a specific property ID
  getTotalsFor(propertyId: string): FinancialTotals {
    const transactions = this.allTransactions() ?? [];
    return transactions
      .filter(t => t.propertyId === propertyId)
      .reduce((acc, curr) => {
        if (curr.type === 'INCOME') acc.income += curr.amount;
        if (curr.type === 'EXPENSE') acc.expense += curr.amount;
        acc.balance = acc.income - acc.expense;
        return acc;
      }, { income: 0, expense: 0, balance: 0 });
  }

  /** Add a new transaction and refresh the list */
  addTransaction(tx: Transaction) {
    this.http.post<Transaction>(this.apiUrl, tx).subscribe(() => {
      this.loadAll();
    });
  }
}