import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonContent,
  IonInput,
} from '@ionic/angular';

interface ChatMessage {
  role: 'bot' | 'user';
  text: string;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  imports: [FormsModule, IonContent, IonInput, IonButton],
})
export class ChatPage {
  private readonly router = inject(Router);
  private readonly alertController = inject(AlertController);

  userMessage = '';
  messages: ChatMessage[] = [
    {
      role: 'bot',
      text: 'Estoy aquí para escucharte. Este chat es una simulación de acompañamiento y no reemplaza ayuda profesional.',
    },
  ];

  private readonly botReplies = [
    'Gracias por confiar. Estoy contigo.',
    'Lo que sientes es válido. Tómate tu tiempo.',
    'Respira profundo. Este es un espacio seguro.',
    'Si sientes riesgo, usa Ayuda inmediata desde el menú.',
  ];

  async sendMessage(): Promise<void> {
    const text = this.userMessage.trim();
    if (!text) {
      const alert = await this.alertController.create({
        header: 'Validación',
        message: 'Escribe un mensaje antes de enviar.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    this.messages.push({ role: 'user', text });
    const reply =
      this.botReplies[Math.floor(Math.random() * this.botReplies.length)];
    this.messages.push({ role: 'bot', text: reply });
    this.userMessage = '';

    setTimeout(() => {
      const box = document.querySelector('.chat-box');
      if (box) {
        box.scrollTop = box.scrollHeight;
      }
    });
  }

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
