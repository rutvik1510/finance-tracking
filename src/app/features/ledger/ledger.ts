import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FinanceService } from '../../core/services/finance';
import { StateService } from '../../core/services/state';
import { Transaction, TransactionType, PropertyId } from '../../core/models/transaction.model';

@Component({
  selector: 'app-ledger',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ledger.html',
  styleUrls: ['./ledger.css'],
})
export class Ledger {
  // Reactive form fields
  description: string = '';
  amount: number | null = null;
  type: TransactionType = 'EXPENSE';
  // propertyId will be set from route param
  propertyId!: PropertyId;

  // Inject services
  private finance = inject(FinanceService);
  private route = inject(ActivatedRoute);
  private state = inject(StateService);

  constructor() {
    const param = this.route.snapshot.paramMap.get('propertyId') as PropertyId;
    this.propertyId = param ?? 'earthy-escape';
    // set the active property in the shared state so filteredTransactions works per house
    this.state.updateProperty(this.propertyId);
  }

  // Helper to submit a new expense/income
  addTransaction() {
    if (!this.description || this.amount === null) return;
    const newTx: Transaction = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      amount: this.amount,
      category: 'General',
      type: this.type,
      propertyId: this.propertyId,
      description: this.description,
    };
    // Post to the mock API (json-server) and refresh signal
    this.finance.addTransaction(newTx);
    // Clear form
    this.description = '';
    this.amount = null;
  }

  get isConsolidated() {
    return this.state.activeProperty() === 'all';
  }

  // Expose data for the template
  get transactions() {
    return this.finance.filteredTransactions();
  }

  get totals() {
    return this.finance.totals();
  }
}
