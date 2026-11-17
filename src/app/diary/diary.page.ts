import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonTextarea } from '@ionic/angular';

import { AppoyoService } from '../services/appoyo.service';

@Component({
  selector: 'app-diary',
  templateUrl: './diary.page.html',
  styleUrls: ['./diary.page.scss'],
  imports: [FormsModule, IonContent, IonTextarea, IonButton],
})
export class DiaryPage implements OnInit {
  diaryText = '';
  savedMessage = '';

  constructor(
    private readonly router: Router,
    private readonly appoyo: AppoyoService,
  ) {}

  ngOnInit(): void {
    this.diaryText = this.appoyo.getDiary();
  }

  saveDiary(): void {
    this.appoyo.saveDiary(this.diaryText);
    this.savedMessage = 'Reflexión guardada con éxito 💚';
  }

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
