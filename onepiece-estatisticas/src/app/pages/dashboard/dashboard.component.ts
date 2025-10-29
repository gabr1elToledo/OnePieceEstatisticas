import { Component, OnInit } from '@angular/core';
import { StorageService } from '../../core/storage.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  total = 0;
  wins = 0;
  draws = 0;
  losses = 0;
  winRate = 0;

  constructor(private storage: StorageService) {}

  ngOnInit() {
    const store = this.storage.listMatches();

    this.total = store.length;
    this.wins = store.filter(m => m.result === 'win').length;
    this.draws = store.filter(m => m.result === 'draw').length;
    this.losses = store.filter(m => m.result === 'loss').length;
    this.winRate = this.total ? Math.round((this.wins / this.total) * 100) : 0;
  }
}
