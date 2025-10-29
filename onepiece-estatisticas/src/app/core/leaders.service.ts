import { Injectable } from '@angular/core';
import { Leader } from './models';
import { LEADERS_SEED } from './leaders.data';

const KEY = 'ope_leaders';

@Injectable({ providedIn: 'root' })
export class LeadersService {
  private cache: Leader[] | null = null;

  list(): Leader[] {
    if (this.cache) return this.cache;
    const local = localStorage.getItem(KEY);
    this.cache = local ? JSON.parse(local) as Leader[] : LEADERS_SEED;
    return this.cache;
  }

  saveAll(leaders: Leader[]) {
    // normaliza
    const norm = leaders.map(l => ({
      id: String(l.id).trim(),
      name: String(l.name).trim(),
      colors: Array.isArray(l.colors) ? l.colors.map(c => String(c).toLowerCase().trim()) : [],
      set: l.set ? String(l.set).trim() : undefined
    })) as Leader[];

    localStorage.setItem(KEY, JSON.stringify(norm));
    this.cache = norm;
  }

  clearToSeed() {
    localStorage.removeItem(KEY);
    this.cache = null;
  }

  // Importa CSV no padrão: id,name,colors,set  (colors separadas por / ou ,)
  importCSV(csvText: string) {
    const lines = csvText.split(/\r?\n/).filter(Boolean);
    const head = lines[0].split(',').map(s=>s.trim().toLowerCase());
    const idx = {
      id: head.indexOf('id'),
      name: head.indexOf('name'),
      colors: head.indexOf('colors'),
      set: head.indexOf('set'),
    };
    const out: Leader[] = [];
    for (let i=1;i<lines.length;i++){
      const cols = lines[i].split(',').map(s=>s.trim());
      const id = idx.id >=0 ? cols[idx.id] : '';
      const name = idx.name >=0 ? cols[idx.name] : '';
      const colorsRaw = idx.colors >=0 ? cols[idx.colors] : '';
      const set = idx.set >=0 ? cols[idx.set] : undefined;
      if (!id || !name) continue;
      const colors = colorsRaw ? colorsRaw.split(/[\/|,;]/).map(s=>s.trim().toLowerCase()).filter(Boolean) : [];
      out.push({ id, name, colors, set });
    }
    this.saveAll(out);
    return out.length;
  }
}
