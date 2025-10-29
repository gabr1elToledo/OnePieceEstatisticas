import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../../../core/storage.service';
import { MatchItem } from '../../../core/models';
import { LeadersService } from '../../../core/leaders.service';
import { Leader } from '../../../core/models';
import { CommonModule } from '@angular/common';

const uid = () => crypto.randomUUID();

@Component({
  selector: 'app-match-form',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './match-form.component.html',
  styleUrls: ['./match-form.component.scss']
})
export class MatchFormComponent implements OnInit {
  @Output() saved = new EventEmitter<void>();

  // ❌ NÃO inicializar com this.storage aqui
  decks: { id: string; name: string }[] = [];
  events: { id: string; name: string }[] = [];
  leaders: Leader[] = [];

  form = {
    result: 'win',
    oppDeckArchetype: '',
    started: 'unknown',
    mulligans: 0,
    datePlayed: new Date().toISOString().slice(0,10),
    myDeckId: '',
    eventId: '',
    bestOf: 1,
    round: 1,
    myScore: 0,
    oppScore: 0,
    oppLeaderId: '',
  };

  constructor(private storage: StorageService, private leadersSvc: LeadersService) {}

  ngOnInit() {
    this.reloadLists();
     this.leaders = this.leadersSvc.list();
  }

  private reloadLists() {
    this.decks = this.storage.listDecks();
    this.events = this.storage.listEvents();
    // se ainda não tem deck selecionado, tenta setar o primeiro
    if (!this.form.myDeckId) this.form.myDeckId = this.decks[0]?.id || '';
  }

  save() {
    let myDeckId = this.form.myDeckId;
    const oppLeader = this.leaders.find(l => l.id === this.form.oppLeaderId);

    // cria um deck padrão se não houver
    if (!myDeckId) {
      myDeckId = 'deck-' + uid();
      this.storage.upsertDeck({ id: myDeckId, name: 'Meu Deck', createdAt: new Date().toISOString() });
      this.reloadLists(); // atualiza a lista após criar
    }

    const m: MatchItem = {
      id: uid(),
      datePlayed: this.form.datePlayed,
      myDeckId,
      eventId: this.form.eventId || undefined,
      result: this.form.result as any,
      oppDeckArchetype: this.form.oppDeckArchetype || undefined,
      started: this.form.started as any,
      mulligans: Number(this.form.mulligans) || 0,
      bestOf: Number(this.form.bestOf) || 1,
      round: Number(this.form.round) || 1,
      myScore: Number(this.form.myScore) || 0,
      oppScore: Number(this.form.oppScore) || 0,
      createdAt: new Date().toISOString(),
      oppLeaderId: oppLeader?.id,
      oppLeaderName: oppLeader?.name,
    };

    this.storage.upsertMatch(m);
    this.saved.emit();

    // reset leve
    this.form = { ...this.form, oppDeckArchetype: '', mulligans: 0, started: 'unknown', result: 'win', bestOf: 1, round: 1, myScore: 0, oppScore: 0, oppLeaderId: ''};
  }
}
