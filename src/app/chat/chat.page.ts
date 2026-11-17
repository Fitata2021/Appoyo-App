import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonInput } from '@ionic/angular';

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
  userMessage = '';
  messages: ChatMessage[] = [
    {
      role: 'bot',
      text: 'Estoy aquí para escucharte. Puedes expresarte con confianza. (Chat simulado)',
    },
  ];

  private readonly botReplies = [
    'Gracias por confiar. Estoy contigo.',
    'Lo que sientes es válido. Tómate tu tiempo.',
    'Respira profundo. Este es un espacio seguro.',
    'No estás solo. Puedes seguir escribiendo si lo necesitas.',
  ];

  constructor(private readonly router: Router) {}

  sendMessage(): void {
    const text = this.userMessage.trim();
    if (!text) {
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
