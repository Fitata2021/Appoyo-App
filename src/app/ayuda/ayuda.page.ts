import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

interface HelpContact {
  name: string;
  detail: string;
  actionLabel: string;
  href: string;
}

@Component({
  selector: 'app-ayuda',
  templateUrl: './ayuda.page.html',
  styleUrls: ['./ayuda.page.scss'],
  imports: [IonContent, IonButton],
})
export class AyudaPage {
  private readonly router = inject(Router);

  readonly contacts: HelpContact[] = [
    {
      name: 'Línea 106',
      detail: 'Orientación en salud mental (Colombia).',
      actionLabel: 'Llamar 106',
      href: 'tel:106',
    },
    {
      name: 'Emergencias 123',
      detail: 'Atención de emergencias locales.',
      actionLabel: 'Llamar 123',
      href: 'tel:123',
    },
    {
      name: 'Línea 192 opción 4',
      detail: 'Orientación ante riesgo de suicidio.',
      actionLabel: 'Llamar 192',
      href: 'tel:192',
    },
  ];

  backToSections(): void {
    void this.router.navigateByUrl('/support');
  }
}
