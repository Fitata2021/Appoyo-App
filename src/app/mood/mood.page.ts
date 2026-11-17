import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonContent,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular';

import { AppoyoService, type MoodKey } from '../services/appoyo.service';

@Component({
  selector: 'app-mood',
  templateUrl: './mood.page.html',
  styleUrls: ['./mood.page.scss'],
  imports: [
    FormsModule,
    IonContent,
    IonSelect,
    IonSelectOption,
    IonButton,
  ],
})
export class MoodPage {
  selectedMood: MoodKey | '' = '';

  constructor(
    private readonly router: Router,
    private readonly appoyo: AppoyoService,
    private readonly alertController: AlertController,
  ) {}

  async submitMood(): Promise<void> {
    if (!this.selectedMood) {
      const alert = await this.alertController.create({
        header: 'Atención',
        message: 'Selecciona una opción',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    this.appoyo.setMood(this.selectedMood);
    void this.router.navigateByUrl('/support');
  }

  goHome(): void {
    void this.router.navigateByUrl('/welcome');
  }

  goHistory(): void {
    void this.router.navigateByUrl('/history');
  }
}
