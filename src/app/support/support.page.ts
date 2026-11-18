import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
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
  private readonly router = inject(Router);
  readonly datos = inject(AppoyoService);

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

  showHelp(): void {
    void this.router.navigateByUrl('/ayuda');
  }

  goHome(): void {
    void this.router.navigateByUrl('/welcome');
  }
}
