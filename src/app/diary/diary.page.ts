import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonContent,
  IonTextarea,
} from '@ionic/angular';

import { AppoyoService } from '../services/appoyo.service';

@Component({
  selector: 'app-diary',
  templateUrl: './diary.page.html',
  styleUrls: ['./diary.page.scss'],
  imports: [FormsModule, IonContent, IonTextarea, IonButton],
})
export class DiaryPage implements OnInit {
  private readonly router = inject(Router);
  private readonly datos = inject(AppoyoService);
  private readonly alertController = inject(AlertController);

  diaryText = '';
  savedMessage = '';

  ngOnInit(): void {
    this.diaryText = this.datos.diaryText();
  }

  async saveDiary(): Promise<void> {
    const text = this.diaryText.trim();
    if (!text) {
      const alert = await this.alertController.create({
        header: 'Validación',
        message: 'Escribe una reflexión antes de guardar.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    const saved = await this.datos.saveDiary(text);
    if (!saved) {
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

    this.savedMessage = 'Reflexión guardada con éxito 💚';
  }

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
