import { Component, OnInit } from '@angular/core';
import { StorageService } from '../../core/storage.service';
import { CommonModule } from '@angular/common';
import { MatchItem } from '../../core/models';
import { MatchFormComponent } from './match-form/match-form.component';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule, FormsModule, MatchFormComponent],
  templateUrl: './matches.component.html',
  styleUrls: ['./matches.component.scss'],
  animations: [
    trigger('listAnim', [
      transition(':enter', [
        query('tr', [
          style({opacity:0, transform:'translateY(6px)'}),
          stagger(40, animate('220ms ease', style({opacity:1, transform:'none'})))
        ], { optional:true })
      ])
    ]),
    trigger('rowAnim', [
      transition(':enter', [
        style({opacity:0, transform:'translateY(6px)'}), animate('220ms ease')
      ]),
      transition(':leave', [
        animate('180ms ease', style({opacity:0, transform:'translateY(-6px)'}))
      ])
    ])
  ]
})
export class MatchesComponent implements OnInit {
  rows: MatchItem[] = [];
  all: MatchItem[] = [];
  trackById = (_:number, r:any)=> r.id;

  // ❌ NÃO inicializar com this.storage aqui
  decks: { id: string; name: string }[] = [];
  events: { id: string; name: string }[] = [];

  // filtros
  q = '';
  result = '';
  deckId = '';
  eventId = '';
  dateFrom = '';
  dateTo = '';

  constructor(private storage: StorageService) {}

  ngOnInit() {
    this.decks = this.storage.listDecks();
    this.events = this.storage.listEvents();
    this.reload();
  }

  avatarBg(name?: string){
    const n = (name||'x').charCodeAt(0);
    const palette = [`linear-gradient(180deg, var(--op-blue), #215fb1)`,
                     `linear-gradient(180deg, var(--op-red), #b91f2a)`,
                     `linear-gradient(180deg, var(--op-yellow), #d8a300)`];
    return palette[n % palette.length];
  }

  reload() {
    this.all = this.storage.listMatches()
      .sort((a,b)=> (b.datePlayed || '').localeCompare(a.datePlayed || ''));
    this.applyFilters();
    // opcional: recarregar referências (caso tenha criado deck/evento em outra tela)
    this.decks = this.storage.listDecks();
    this.events = this.storage.listEvents();
  }

  applyFilters() {
    const f = (r: MatchItem) => {
      if (this.q && !(r.oppDeckArchetype || '').toLowerCase().includes(this.q.toLowerCase())) return false;
      if (this.result && r.result !== this.result) return false;
      if (this.deckId && r.myDeckId !== this.deckId) return false;
      if (this.eventId && r.eventId !== this.eventId) return false;
      if (this.dateFrom && (r.datePlayed || '') < this.dateFrom) return false;
      if (this.dateTo && (r.datePlayed || '') > this.dateTo) return false;
      return true;
    };
    this.rows = this.all.filter(f);
  }

  remove(id: string) {
    if (!confirm('Excluir esta partida?')) return;
    this.storage.deleteMatch(id);
    this.reload();
  }

  deckName(id?: string) { return this.decks.find(d => d.id === id)?.name || '—'; }
  eventName(id?: string) { return this.events.find(e => e.id === id)?.name || '—'; }
}
