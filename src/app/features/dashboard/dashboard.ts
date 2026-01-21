import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../core/services/finance';
import { StateService } from '../../core/services/state';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <header class="page-header">
        <div>
          <h1>{{ state.activePropertyName() }}</h1>
          <p class="subtitle">Financial Overview & Comparison</p>
        </div>
        <div class="date-badge">{{ today | date:'mediumDate' }}</div>
      </header>

      <!-- Overall Stats Grid (Consolidated) -->
      <div class="stats-grid">
        <div class="stat-card income">
          <div class="icon-wrapper"><span class="material-symbol">↓</span></div>
          <div class="stat-info">
            <span class="label">Total Income</span>
            <span class="value">{{ finance.totals().income | currency:'INR' }}</span>
          </div>
        </div>
        <div class="stat-card expense">
          <div class="icon-wrapper"><span class="material-symbol">↑</span></div>
          <div class="stat-info">
            <span class="label">Total Expenses</span>
            <span class="value">{{ finance.totals().expense | currency:'INR' }}</span>
          </div>
        </div>
        <div class="stat-card" [class.negative]="finance.totals().balance < 0">
          <div class="icon-wrapper balance-icon"><span class="material-symbol">=</span></div>
          <div class="stat-info">
            <span class="label">Net Balance</span>
            <span class="value">{{ finance.totals().balance | currency:'INR' }}</span>
          </div>
        </div>
      </div>

      <!-- COMPARISON SECTION (Only visible on consolidated view) -->
      <div class="comparison-section" *ngIf="state.activeProperty() === 'all'">
        <h3>Property Comparison</h3>
        <div class="comparison-grid">
          
          <!-- Card 1: Earthy Escape -->
          <div class="property-card">
            <div class="card-header">
              <h4>Earthy Escape</h4>
              <span class="badge">House 1</span>
            </div>
            <div class="mini-stats">
              <div class="row">
                <span class="l">Income</span>
                <span class="v success">{{ finance.getTotalsFor('earthy-escape').income | currency:'INR' }}</span>
              </div>
              <div class="row">
                <span class="l">Expenses</span>
                <span class="v danger">{{ finance.getTotalsFor('earthy-escape').expense | currency:'INR' }}</span>
              </div>
              <div class="divider"></div>
              <div class="row total">
                <span class="l">Profit</span>
                <span class="v">{{ finance.getTotalsFor('earthy-escape').balance | currency:'INR' }}</span>
              </div>
            </div>
          </div>

          <!-- Card 2: Millennium Farm -->
          <div class="property-card">
            <div class="card-header">
              <h4>Millennium Farm</h4>
              <span class="badge">House 2</span>
            </div>
            <div class="mini-stats">
              <div class="row">
                <span class="l">Income</span>
                <span class="v success">{{ finance.getTotalsFor('millennium-farm').income | currency:'INR' }}</span>
              </div>
              <div class="row">
                <span class="l">Expenses</span>
                <span class="v danger">{{ finance.getTotalsFor('millennium-farm').expense | currency:'INR' }}</span>
              </div>
              <div class="divider"></div>
              <div class="row total">
                <span class="l">Profit</span>
                <span class="v">{{ finance.getTotalsFor('millennium-farm').balance | currency:'INR' }}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  `,
  styles: `
    .dashboard-container { max-width: 1200px; margin: 0 auto; padding: 2rem; }
    
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    h1 { font-size: 1.8rem; color: var(--text-dark); margin-bottom: 0.25rem; }
    .subtitle { color: var(--text-gray); margin: 0; font-size: 0.95rem; }
    .date-badge { background: white; padding: 0.5rem 1rem; border-radius: 20px; font-weight: 500; font-size: 0.9rem; color: var(--text-gray); border: 1px solid var(--border-color); }

    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem; }
    .stat-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: var(--shadow-sm); border: 1px solid var(--border-color); display: flex; align-items: center; gap: 1rem; transition: transform 0.2s; }
    
    .icon-wrapper { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: bold; }
    .income .icon-wrapper { background: #d1fae5; color: var(--success); }
    .expense .icon-wrapper { background: #fee2e2; color: var(--danger); }
    .balance-icon { background: #e0e7ff; color: var(--primary); }
    .stat-card.negative .value { color: var(--danger); }

    .stat-info { display: flex; flex-direction: column; }
    .stat-info .label { font-size: 0.85rem; color: var(--text-gray); text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
    .stat-info .value { font-size: 1.5rem; font-weight: 700; color: var(--text-dark); margin-top: 0.25rem; }

    /* Comparison Section Styles */
    .comparison-section { margin-bottom: 3rem; }
    .comparison-section h3 { margin-bottom: 1.5rem; color: var(--text-dark); font-size: 1.2rem; }
    .comparison-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
    
    .property-card { background: white; padding: 1.5rem; border-radius: 12px; border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .card-header h4 { font-size: 1.1rem; color: var(--text-dark); }
    .badge { background: #f3f4f6; padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.75rem; font-weight: 600; color: var(--text-gray); }
    
    .mini-stats .row { display: flex; justify-content: space-between; margin-bottom: 0.75rem; font-size: 0.95rem; }
    .mini-stats .l { color: var(--text-gray); }
    .mini-stats .v { font-weight: 600; color: var(--text-dark); }
    .mini-stats .v.success { color: var(--success); }
    .mini-stats .v.danger { color: var(--danger); }
    .divider { height: 1px; background: var(--border-color); margin: 0.75rem 0; }
    .mini-stats .total .v { font-size: 1.1rem; color: var(--primary); }

    .empty-state { padding: 3rem; text-align: center; color: var(--text-gray); font-style: italic; }

    @media (max-width: 640px) {
      .stats-grid, .comparison-grid { grid-template-columns: 1fr; }
      .page-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
    }
  `
})
export class DashboardComponent {
  public finance = inject(FinanceService);
  public state = inject(StateService);
  public today = new Date();
}