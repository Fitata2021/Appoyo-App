import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonRow,
} from '@ionic/angular';

import { AppoyoService } from '../services/appoyo.service';

@Component({
  selector: 'app-support',
  templateUrl: './support.page.html',
  styleUrls: ['./support.page.scss'],
  imports: [IonContent, IonGrid, IonRow, IonCol, IonButton],
})
export class SupportPage {
  constructor(
    private readonly router: Router,
    private readonly appoyo: AppoyoService,
    private readonly alertController: AlertController,
  ) {}

  get supportMessage(): string {
    return (
      this.appoyo.supportMessage ||
      'Estamos aquí para acompañarte en lo que necesites.'
    );
  }

  showChat(): void {
    void this.router.navigateByUrl('/chat');
  }

  showDiary(): void {
    void this.router.navigateByUrl('/diary');
  }

  showBlog(): void {
    void this.router.navigateByUrl('/blog');
  }

  showHistory(): void {
    void this.router.navigateByUrl('/history');
  }

  async contactHelp(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Ayuda inmediata',
      message: 'Llamando de emergencia a profesional de salud ❤️‍🩹',
      buttons: ['OK'],
    });
    await alert.present();
  }

  goHome(): void {
    void this.router.navigateByUrl('/welcome');
  }
}
