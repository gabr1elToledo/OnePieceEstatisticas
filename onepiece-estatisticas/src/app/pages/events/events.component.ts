import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StorageService } from '../../core/storage.service';
import { EventItem } from '../../core/models';

const uid = () => crypto.randomUUID();

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent {
  rows: EventItem[] = [];
  form = { id: '', name: '', type: 'Local', location: '', startDate: '' };

  constructor(private storage: StorageService) { this.load(); }
  load() { this.rows = this.storage.listEvents(); }

  edit(e?: EventItem) {
    if (!e) { this.form = { id: '', name: '', type: 'Local', location: '', startDate: '' }; return; }
    this.form = {
      id: e.id, name: e.name, type: (e.type as any) || 'Local',
      location: e.location || '', startDate: e.startDate || ''
    };
  }

  save() {
    if (!this.form.name.trim()) return;
    const ev: EventItem = {
      id: this.form.id || uid(),
      name: this.form.name.trim(),
      type: this.form.type as any,
      location: this.form.location || undefined,
      startDate: this.form.startDate || undefined,
      createdAt: new Date().toISOString()
    };
    this.storage.upsertEvent(ev);
    this.edit();
    this.load();
  }

  remove(id: string) {
    if (!confirm('Excluir este evento? As partidas ficarão sem vínculo.')) return;
    this.storage.deleteEvent(id);
    this.load();
  }
}
