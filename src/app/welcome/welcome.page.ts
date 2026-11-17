import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  imports: [IonContent, IonButton],
})
export class WelcomePage {
  constructor(private readonly router: Router) {}

  startApp(): void {
    void this.router.navigateByUrl('/mood');
  }
}
