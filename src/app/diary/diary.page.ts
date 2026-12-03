import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonContent,
  IonIcon,
  IonTextarea,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { timeOutline } from 'ionicons/icons';

import {
  AppoyoService,
  DIARY_MAX_CHARS,
} from '../services/appoyo.service';

addIcons({ timeOutline });

@Component({
  selector: 'app-diary',
  templateUrl: './diary.page.html',
  styleUrls: ['./diary.page.scss'],
  imports: [FormsModule, IonContent, IonTextarea, IonButton, IonIcon],
})
export class DiaryPage {
  private readonly router = inject(Router);
  private readonly datos = inject(AppoyoService);
  private readonly alertController = inject(AlertController);

  readonly maxChars = DIARY_MAX_CHARS;
  diaryText = '';
  savedMessage = '';

  get charCount(): number {
    return this.diaryText.length;
  }

  onDiaryInput(event: CustomEvent): void {
    const value = String(event.detail?.value ?? '');
    this.diaryText = value.slice(0, this.maxChars);
    this.savedMessage = '';
  }

  async saveDiary(): Promise<void> {
    const result = await this.datos.saveDiaryEntry(this.diaryText);

    if (result === 'empty') {
      const alert = await this.alertController.create({
        header: 'Validación',
        message: 'Escribe una reflexión antes de guardar.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    if (result === 'too-long') {
      const alert = await this.alertController.create({
        header: 'Límite de caracteres',
        message: `Cada reflexión puede tener máximo ${this.maxChars} caracteres.`,
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    if (result === 'no-consent') {
      const alert = await this.alertController.create({
        header: 'Consentimiento requerido',
        message: 'Acepta la privacidad para guardar datos en este dispositivo.',
        buttons: [
          {
            text: 'Ir a privacidad',
            handler: () => {
              void this.router.navigateByUrl('/privacidad');
            },
          },
        ],
      });
      await alert.present();
      return;
    }

    this.diaryText = '';
    this.savedMessage = 'Reflexión guardada en tu historial 💚';
  }

  goHistory(): void {
    void this.router.navigateByUrl('/diary-history');
  }

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
