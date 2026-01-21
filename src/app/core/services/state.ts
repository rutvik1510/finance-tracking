import { Injectable, signal, computed } from '@angular/core';
import { PropertyId } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class StateService {
  private selectedPropertyId = signal<PropertyId | 'all'>('all');
  activeProperty = this.selectedPropertyId.asReadonly();

  activePropertyName = computed(() => {
    const id = this.selectedPropertyId();
    if (id === 'earthy-escape') return 'Earthy Escape';
    if (id === 'millennium-farm') return 'Millennium Farm House';
    return 'XYZ Consolidated View';
  });

  updateProperty(id: PropertyId | 'all') {
    this.selectedPropertyId.set(id);
  }
}