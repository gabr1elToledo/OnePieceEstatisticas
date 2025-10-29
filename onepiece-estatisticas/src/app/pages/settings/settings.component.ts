import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeadersService } from '../../core/leaders.service';
import { Leader } from '../../core/models';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  count = 0;
  preview: Leader[] = [];

  constructor(private leaders: LeadersService) {}

  importJSON(evt: Event) {
    const file = (evt.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as Leader[];
        this.leaders.saveAll(data);
        this.count = data.length;
        this.preview = this.leaders.list().slice(0, 10);
        alert(`Importado ${this.count} líderes (JSON).`);
      } catch {
        alert('JSON inválido.');
      }
    };
    reader.readAsText(file);
  }

  importCSV(evt: Event) {
    const file = (evt.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const n = this.leaders.importCSV(String(reader.result));
      this.count = n;
      this.preview = this.leaders.list().slice(0, 10);
      alert(`Importado ${n} líderes (CSV).`);
    };
    reader.readAsText(file);
  }

  resetToSeed() {
    this.leaders.clearToSeed();
    this.preview = this.leaders.list().slice(0, 10);
    alert('Catálogo resetado para o seed do projeto.');
  }
}
