import { Component } from '@angular/core';
import { DashboardComponent } from './features/dashboard/dashboard';
import { PropertyManagerComponent } from './features/property-manager/property-manager';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DashboardComponent, PropertyManagerComponent, RouterModule],
  template: `
    <div class="main-wrapper">
      <app-property-manager />
      <app-dashboard />
      <router-outlet></router-outlet>
    </div>
  `,
  styles: `
    .main-wrapper {
      font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background-color: #f8fafc;
      min-height: 100vh;
    }
  `
})
export class App { }