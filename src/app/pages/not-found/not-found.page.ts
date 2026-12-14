import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, IonIcon],
  template: `
    <ion-content class="ion-padding">
      <div class="empty-state">
        <ion-icon name="alert-circle-outline"></ion-icon>
        <h2>Página no encontrada</h2>
        <p>La dirección que buscas no existe o ha cambiado.</p>
        <ion-button routerLink="/tabs/home" shape="round">Ir a la portada</ion-button>
      </div>
    </ion-content>
  `
})
export class NotFoundPage {}
