export type MatchResult = 'win' | 'loss' | 'draw';
export type WhoStarted = 'me' | 'opp' | 'unknown';

export interface Deck {
  id: string;
  name: string;
  leader?: string;
  colors?: string[]; // ['red','green'] etc.
  archetype?: string;
  createdAt: string; // ISO
}

export interface EventItem {
  id: string;
  name: string;
  type?: 'Local' | 'Store' | 'Regional' | 'Online';
  location?: string;
  startDate?: string; // yyyy-MM-dd
  notes?: string;
  createdAt: string;
}

export interface MatchItem {
  id: string;
  datePlayed: string; // yyyy-MM-dd
  format?: string;
  round?: number;
  bestOf?: number; // 1 ou 3
  myDeckId: string;
  oppDeckArchetype?: string;
  result: MatchResult;
  myScore?: number;
  oppScore?: number;
  started?: WhoStarted;
  mulligans?: number;
  winCondition?: string;
  notes?: string;
  eventId?: string;
  createdAt: string;
  oppLeaderId?: string;
  oppLeaderName?: string;

}

export interface Leader {
  id: string;
  name: string;
  colors: string[];
  set?: string;
}
