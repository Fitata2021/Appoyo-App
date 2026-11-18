import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonButton, IonContent } from '@ionic/angular';

import { AppoyoService } from '../services/appoyo.service';

@Component({
  selector: 'app-privacidad',
  templateUrl: './privacidad.page.html',
  styleUrls: ['./privacidad.page.scss'],
  imports: [IonContent, IonButton],
})
export class PrivacidadPage {
  private readonly router = inject(Router);
  private readonly datos = inject(AppoyoService);
  private readonly alertController = inject(AlertController);

  readonly yaAcepto = this.datos.hasConsent;

  async acceptConsent(): Promise<void> {
    await this.datos.acceptConsent();

    const alert = await this.alertController.create({
      header: 'Consentimiento guardado',
      message:
        'Podrás registrar tu estado de ánimo y diario en este dispositivo.',
      buttons: ['Continuar'],
    });
    await alert.present();
    await alert.onDidDismiss();
    void this.router.navigateByUrl('/mood');
  }

  goBack(): void {
    void this.router.navigateByUrl('/welcome');
  }
}
