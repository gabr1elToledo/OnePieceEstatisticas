import { Component } from '@angular/core';
import { StorageService } from '../../core/storage.service';
import { Deck } from '../../core/models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LeadersService } from '../../core/leaders.service';
import { Leader } from '../../core/models';

const uid = () => crypto.randomUUID();

@Component({
  selector: 'app-decks',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './decks.component.html',
  styleUrls: ['./decks.component.scss']
})
export class DecksComponent {
  decks: Deck[] = [];
  leaders: Leader[] = [];
  form = { id: '', name: '', leaderId: '', leader: '' };

  constructor(
    private storage: StorageService,
    private leadersService: LeadersService
  ) { this.load(); }
  load() { 
    this.decks = this.storage.listDecks(); 
    this.leaders = this.leadersService.list();
  }

  edit(d?: Deck) {
    if (!d) { this.form = { id: '', name: '', leaderId: '', leader: '' }; return; }
    const found = this.leaders.find(l => l.name === d.leader);
    this.form = { id: d.id, name: d.name, leaderId: found?.id || '', leader: d.leader || '' };
  }

  save() {
   if (!this.form.name.trim()) return;
    const sel = this.leaders.find(l => l.id === this.form.leaderId);
    const deck: Deck = {
      id: this.form.id || crypto.randomUUID(),
      name: this.form.name.trim(),
      leader: sel?.name || (this.form.leader || undefined),
      createdAt: new Date().toISOString()
    };
    this.storage.upsertDeck(deck);
    this.edit();
    this.load();
  }

  remove(id: string) {
    if (!confirm('Excluir este deck? As partidas manterão o deck vazio.')) return;
    this.storage.deleteDeck(id);
    this.load();
  }
}
