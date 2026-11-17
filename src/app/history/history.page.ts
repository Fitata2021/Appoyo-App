import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonContent,
} from '@ionic/angular';

import {
  AppoyoService,
  type MoodEntry,
} from '../services/appoyo.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  imports: [DatePipe, IonContent, IonButton],
})
export class HistoryPage implements OnInit {
  history: MoodEntry[] = [];

  constructor(
    private readonly router: Router,
    private readonly appoyo: AppoyoService,
    private readonly alertController: AlertController,
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  ionViewWillEnter(): void {
    this.refresh();
  }

  refresh(): void {
    this.history = this.appoyo.getMoodHistory();
  }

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
            this.appoyo.clearMoodHistory();
            this.refresh();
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
