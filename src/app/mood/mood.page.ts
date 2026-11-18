import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonContent,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown } from 'ionicons/icons';

import { AppoyoService, type MoodKey } from '../services/appoyo.service';

addIcons({ chevronDown });

@Component({
  selector: 'app-mood',
  templateUrl: './mood.page.html',
  styleUrls: ['./mood.page.scss'],
  imports: [FormsModule, IonContent, IonSelect, IonSelectOption, IonButton],
})
export class MoodPage {
  private readonly router = inject(Router);
  private readonly datos = inject(AppoyoService);
  private readonly alertController = inject(AlertController);

  selectedMood: MoodKey | '' = '';

  async submitMood(): Promise<void> {
    if (!this.selectedMood) {
      const alert = await this.alertController.create({
        header: 'Validación',
        message: 'Selecciona cómo te sientes hoy para continuar.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    if (!this.datos.hasConsent()) {
      const alert = await this.alertController.create({
        header: 'Consentimiento requerido',
        message: 'Antes de guardar tu estado, acepta la privacidad.',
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

    await this.datos.setMood(this.selectedMood);
    void this.router.navigateByUrl('/support');
  }

  goHome(): void {
    void this.router.navigateByUrl('/welcome');
  }

  goHistory(): void {
    void this.router.navigateByUrl('/history');
  }
}
