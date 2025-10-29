import { Injectable } from '@angular/core';
import { Deck, EventItem, MatchItem } from './models';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private keys = { decks: 'ope_decks', events: 'ope_events', matches: 'ope_matches' };

  // base
  private read<T>(key: string): T[] {
    try { return JSON.parse(localStorage.getItem(key) || '[]') as T[]; } catch { return []; }
  }
  private write<T>(key: string, data: T[]) { localStorage.setItem(key, JSON.stringify(data)); }

  // Decks
  listDecks() { return this.read<Deck>(this.keys.decks); }
  upsertDeck(d: Deck) {
    const arr = this.listDecks();
    const i = arr.findIndex(x => x.id === d.id);
    i >= 0 ? (arr[i] = d) : arr.unshift(d);
    this.write(this.keys.decks, arr);
  }
  deleteDeck(id: string) {
    this.write(this.keys.decks, this.listDecks().filter(d => d.id !== id));
    // opcional: também “desanexar” matches desse deck
    const ms = this.listMatches().map(m => m.myDeckId === id ? { ...m, myDeckId: '' } : m);
    this.write(this.keys.matches, ms);
  }

  // Eventos
  listEvents() { return this.read<EventItem>(this.keys.events); }
  upsertEvent(e: EventItem) {
    const arr = this.listEvents();
    const i = arr.findIndex(x => x.id === e.id);
    i >= 0 ? (arr[i] = e) : arr.unshift(e);
    this.write(this.keys.events, arr);
  }
  deleteEvent(id: string) {
    this.write(this.keys.events, this.listEvents().filter(e => e.id !== id));
    const ms = this.listMatches().map(m => m.eventId === id ? { ...m, eventId: undefined } : m);
    this.write(this.keys.matches, ms);
  }

  // Partidas
  listMatches() { return this.read<MatchItem>(this.keys.matches); }
  upsertMatch(m: MatchItem) {
    const arr = this.listMatches();
    const i = arr.findIndex(x => x.id === m.id);
    i >= 0 ? (arr[i] = m) : arr.unshift(m);
    this.write(this.keys.matches, arr);
  }
  deleteMatch(id: string) {
    this.write(this.keys.matches, this.listMatches().filter(m => m.id !== id));
  }
}
