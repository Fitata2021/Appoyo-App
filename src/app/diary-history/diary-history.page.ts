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
  selector: 'app-diary-history',
  templateUrl: './diary-history.page.html',
  styleUrls: ['./diary-history.page.scss'],
  imports: [DatePipe, IonContent, IonButton],
})
export class DiaryHistoryPage {
  private readonly router = inject(Router);
  private readonly alertController = inject(AlertController);
  readonly datos = inject(AppoyoService);

  async clearHistory(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Borrar historial',
      message: '¿Seguro que quieres eliminar todas las reflexiones locales?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Borrar',
          role: 'destructive',
          handler: () => {
            void this.datos.clearDiaryHistory();
          },
        },
      ],
    });
    await alert.present();
  }

  writeEntry(): void {
    void this.router.navigateByUrl('/diary');
  }

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
