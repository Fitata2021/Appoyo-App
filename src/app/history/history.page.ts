import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonContent,
} from '@ionic/angular';

import { AppoyoService } from '../services/appoyo.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  imports: [DatePipe, IonContent, IonButton],
})
export class HistoryPage {
  private readonly router = inject(Router);
  private readonly alertController = inject(AlertController);
  readonly datos = inject(AppoyoService);

  async clearHistory(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Borrar historial',
      message: '¿Seguro que quieres eliminar todos los registros locales?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Borrar',
          role: 'destructive',
          handler: () => {
            void this.datos.clearMoodHistory();
          },
        },
      ],
    });
    await alert.present();
  }

  registerMood(): void {
    void this.router.navigateByUrl('/mood');
  }

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
