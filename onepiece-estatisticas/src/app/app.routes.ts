import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { MatchesComponent } from './pages/matches/matches.component';
import { DecksComponent } from './pages/decks/decks.component';
import { EventsComponent } from './pages/events/events.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent, title: 'OnePieceEstatísticas' },
  { path: 'matches', component: MatchesComponent, title: 'Partidas' },
  { path: 'decks', component: DecksComponent, title: 'Decks' },
  { path: 'events', component: EventsComponent, title: 'Eventos' },
  { path: 'settings', component: SettingsComponent, title: 'Configurações' },
  { path: '**', redirectTo: '' },
];
