import { Injectable } from '@angular/core';

export type MoodKey = 'feliz' | 'triste' | 'ansioso' | 'muymal';

export interface MoodEntry {
  id: string;
  mood: MoodKey;
  label: string;
  message: string;
  createdAt: string;
}

export const MOOD_LABELS: Record<MoodKey, string> = {
  feliz: 'Feliz 🙂',
  triste: 'Triste 😢',
  ansioso: 'Ansioso 😰',
  muymal: 'Muy mal 😔',
};

const MOOD_MESSAGES: Record<MoodKey, string> = {
  feliz: 'Nos alegra saber que te sientes bien. Sigue cuidándote.',
  triste: 'Sentirse triste es válido. No estás solo.',
  ansioso: 'Respira profundo. Este es un espacio seguro.',
  muymal: 'Tu vida importa. Buscar ayuda es un acto de valentía.',
};

const DIARY_KEY = 'appoyo_diary';
const MOOD_HISTORY_KEY = 'appoyo_mood_history';

@Injectable({
  providedIn: 'root',
})
export class AppoyoService {
  supportMessage = '';

  setMood(mood: MoodKey): MoodEntry {
    const entry: MoodEntry = {
      id: `${Date.now()}`,
      mood,
      label: MOOD_LABELS[mood],
      message: MOOD_MESSAGES[mood],
      createdAt: new Date().toISOString(),
    };

    this.supportMessage = entry.message;
    this.saveMoodEntry(entry);
    return entry;
  }

  getMoodHistory(): MoodEntry[] {
    try {
      const raw = localStorage.getItem(MOOD_HISTORY_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as MoodEntry[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  clearMoodHistory(): void {
    localStorage.removeItem(MOOD_HISTORY_KEY);
  }

  getDiary(): string {
    return localStorage.getItem(DIARY_KEY) || '';
  }

  saveDiary(text: string): void {
    localStorage.setItem(DIARY_KEY, text);
  }

  private saveMoodEntry(entry: MoodEntry): void {
    const history = this.getMoodHistory();
    history.unshift(entry);
    localStorage.setItem(MOOD_HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
  }
}
