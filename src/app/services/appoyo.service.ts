import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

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
const CONSENT_KEY = 'appoyo_consent';

@Injectable({
  providedIn: 'root',
})
export class AppoyoService {
  readonly moodHistory = signal<MoodEntry[]>([]);
  readonly diaryText = signal('');
  readonly hasConsent = signal(false);
  readonly supportMessage = signal(
    'Estamos aquí para acompañarte en lo que necesites.',
  );

  constructor() {
    void this.cargar();
  }

  async cargar(): Promise<void> {
    const [history, diary, consent] = await Promise.all([
      Preferences.get({ key: MOOD_HISTORY_KEY }),
      Preferences.get({ key: DIARY_KEY }),
      Preferences.get({ key: CONSENT_KEY }),
    ]);

    this.moodHistory.set(history.value ? JSON.parse(history.value) : []);
    this.diaryText.set(diary.value || '');
    this.hasConsent.set(consent.value === 'true');
  }

  async acceptConsent(): Promise<void> {
    this.hasConsent.set(true);
    await Preferences.set({ key: CONSENT_KEY, value: 'true' });
  }

  async setMood(mood: MoodKey): Promise<MoodEntry> {
    const entry: MoodEntry = {
      id: `${Date.now()}`,
      mood,
      label: MOOD_LABELS[mood],
      message: MOOD_MESSAGES[mood],
      createdAt: new Date().toISOString(),
    };

    this.supportMessage.set(entry.message);

    if (this.hasConsent()) {
      this.moodHistory.update((list) => [entry, ...list].slice(0, 50));
      await this.guardarHistorial();
    }

    return entry;
  }

  async clearMoodHistory(): Promise<void> {
    this.moodHistory.set([]);
    await Preferences.remove({ key: MOOD_HISTORY_KEY });
  }

  async saveDiary(text: string): Promise<boolean> {
    if (!this.hasConsent()) {
      return false;
    }

    this.diaryText.set(text);
    await Preferences.set({ key: DIARY_KEY, value: text });
    return true;
  }

  private async guardarHistorial(): Promise<void> {
    await Preferences.set({
      key: MOOD_HISTORY_KEY,
      value: JSON.stringify(this.moodHistory()),
    });
  }
}
