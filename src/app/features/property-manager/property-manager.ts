import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../../core/services/state';

@Component({
  selector: 'app-property-manager',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="top-nav">
      <div class="logo">
        <span class="logo-icon">F</span> Financial<span class="light">Dash</span>
      </div>
      <div class="tabs">
        <button 
          [class.active]="state.activeProperty() === 'all'" 
          (click)="state.updateProperty('all')">
          Consolidated View
        </button>
        <button 
          [class.active]="state.activeProperty() === 'earthy-escape'" 
          (click)="state.updateProperty('earthy-escape')">
          Earthy Escape
        </button>
        <button 
          [class.active]="state.activeProperty() === 'millennium-farm'" 
          (click)="state.updateProperty('millennium-farm')">
          Millennium Farm
        </button>
      </div>
    </nav>
  `,
  styles: `
    .top-nav {
      background: white;
      border-bottom: 1px solid var(--border-color);
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      box-shadow: var(--shadow-sm);
    }

    .logo {
      font-weight: 700;
      font-size: 1.25rem;
      color: var(--text-dark);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .logo-icon {
      background: var(--primary);
      color: white;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
    }

    .light { font-weight: 300; }

    .tabs { display: flex; gap: 2rem; height: 100%; }
    
    button {
      background: none;
      border: none;
      height: 100%;
      padding: 0 0.5rem;
      color: var(--text-gray);
      font-weight: 500;
      font-size: 0.95rem;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      transition: all 0.2s;
    }

    button:hover { color: var(--primary); }
    
    button.active {
      color: var(--primary);
      border-bottom-color: var(--primary);
    }
  `
})
export class PropertyManagerComponent {
  public state = inject(StateService);
}