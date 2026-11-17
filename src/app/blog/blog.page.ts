import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.page.html',
  styleUrls: ['./blog.page.scss'],
  imports: [IonContent, IonButton],
})
export class BlogPage {
  readonly testimonials = [
    '“Durante mucho tiempo pensé que mi dolor no tenía solución. Me sentía aislado y sin propósito. Hablar con otras personas y aceptar ayuda profesional me permitió reconstruirme poco a poco. Hoy sigo aquí y aprendí que pedir ayuda es un acto de valentía.” — Juan, 24',
    '“Creía que nadie podía entender lo que sentía. La ansiedad me consumía cada día. Descubrí que expresar mis emociones y recibir apoyo cambió completamente mi perspectiva. Mi vida hoy tiene sentido.” — María, 31',
    '“Hubo momentos en los que pensé rendirme. El acompañamiento emocional me ayudó a ver que no estaba solo y que siempre hay una alternativa. Hoy miro atrás con gratitud.” — Andrés, 28',
    '“El estigma me impedía hablar. Cuando lo hice, sentí un alivio inmenso. La ayuda llegó cuando más la necesitaba.” — Laura, 35',
    '“Aprendí que mi historia no termina en el dolor. Hoy soy prueba de que es posible salir adelante.” — Daniela, 27',
    '“Aceptar apoyo cambió mi vida. Nunca es tarde para empezar de nuevo.” — Sebastián, 30',
    '“Hablar salvó mi vida. Hoy vivo con esperanza.” — Carlos, 22',
  ];

  constructor(private readonly router: Router) {}

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
