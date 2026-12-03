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

export interface DiaryEntry {
  id: string;
  text: string;
  createdAt: string;
}

export const MOOD_LABELS: Record<MoodKey, string> = {
  feliz: 'Feliz 🙂',
  triste: 'Triste 😢',
  ansioso: 'Ansioso 😰',
  muymal: 'Muy mal 😔',
};

export const DIARY_MAX_CHARS = 500;

const MOOD_MESSAGES: Record<MoodKey, string> = {
  feliz: 'Nos alegra saber que te sientes bien. Sigue cuidándote.',
  triste: 'Sentirse triste es válido. No estás solo.',
  ansioso: 'Respira profundo. Este es un espacio seguro.',
  muymal: 'Tu vida importa. Buscar ayuda es un acto de valentía.',
};

const DIARY_KEY = 'appoyo_diary';
const DIARY_HISTORY_KEY = 'appoyo_diary_history';
const MOOD_HISTORY_KEY = 'appoyo_mood_history';
const CONSENT_KEY = 'appoyo_consent';

@Injectable({
  providedIn: 'root',
})
export class AppoyoService {
  readonly moodHistory = signal<MoodEntry[]>([]);
  readonly diaryHistory = signal<DiaryEntry[]>([]);
  readonly hasConsent = signal(false);
  readonly supportMessage = signal(
    'Estamos aquí para acompañarte en lo que necesites.',
  );

  constructor() {
    void this.cargar();
  }

  async cargar(): Promise<void> {
    const [history, diaryHistory, legacyDiary, consent] = await Promise.all([
      Preferences.get({ key: MOOD_HISTORY_KEY }),
      Preferences.get({ key: DIARY_HISTORY_KEY }),
      Preferences.get({ key: DIARY_KEY }),
      Preferences.get({ key: CONSENT_KEY }),
    ]);

    this.moodHistory.set(history.value ? JSON.parse(history.value) : []);
    this.hasConsent.set(consent.value === 'true');

    if (diaryHistory.value) {
      this.diaryHistory.set(JSON.parse(diaryHistory.value) as DiaryEntry[]);
      return;
    }

    // Migra el diario antiguo (un solo texto) al nuevo historial.
    if (legacyDiary.value?.trim()) {
      const migrated: DiaryEntry = {
        id: `${Date.now()}`,
        text: legacyDiary.value.trim().slice(0, DIARY_MAX_CHARS),
        createdAt: new Date().toISOString(),
      };
      this.diaryHistory.set([migrated]);
      await this.guardarDiario();
      await Preferences.remove({ key: DIARY_KEY });
    } else {
      this.diaryHistory.set([]);
    }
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

  async saveDiaryEntry(text: string): Promise<'ok' | 'no-consent' | 'empty' | 'too-long'> {
    const cleaned = text.trim();

    if (!cleaned) {
      return 'empty';
    }

    if (cleaned.length > DIARY_MAX_CHARS) {
      return 'too-long';
    }

    if (!this.hasConsent()) {
      return 'no-consent';
    }

    const entry: DiaryEntry = {
      id: `${Date.now()}`,
      text: cleaned,
      createdAt: new Date().toISOString(),
    };

    this.diaryHistory.update((list) => [entry, ...list].slice(0, 50));
    await this.guardarDiario();
    return 'ok';
  }

  async clearDiaryHistory(): Promise<void> {
    this.diaryHistory.set([]);
    await Preferences.remove({ key: DIARY_HISTORY_KEY });
  }

  private async guardarHistorial(): Promise<void> {
    await Preferences.set({
      key: MOOD_HISTORY_KEY,
      value: JSON.stringify(this.moodHistory()),
    });
  }

  private async guardarDiario(): Promise<void> {
    await Preferences.set({
      key: DIARY_HISTORY_KEY,
      value: JSON.stringify(this.diaryHistory()),
    });
  }
}
