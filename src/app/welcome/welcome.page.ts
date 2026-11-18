import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

import { AppoyoService } from '../services/appoyo.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  imports: [IonContent, IonButton],
})
export class WelcomePage {
  private readonly router = inject(Router);
  private readonly datos = inject(AppoyoService);

  startApp(): void {
    if (!this.datos.hasConsent()) {
      void this.router.navigateByUrl('/privacidad');
      return;
    }

    void this.router.navigateByUrl('/mood');
  }

  openPrivacy(): void {
    void this.router.navigateByUrl('/privacidad');
  }
}
