import { Component, inject } from '@angular/core';
import { IonBadge, IonIcon, IonLabel, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular/standalone';
import { NotificationsService } from '../../core/services/notifications.service';

@Component({
  selector: 'app-tabs',
  standalone: true,
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home">
          <ion-icon name="newspaper-outline"></ion-icon>
          <ion-label>Portada</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="saved">
          <ion-icon name="bookmarks-outline"></ion-icon>
          <ion-label>Mi lista</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="notifications">
          <ion-icon name="notifications-outline"></ion-icon>
          @if (notifications.unreadCount() > 0) {
            <ion-badge color="tertiary">{{ notifications.unreadCount() }}</ion-badge>
          }
          <ion-label>Avisos</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="profile">
          <ion-icon name="person-circle-outline"></ion-icon>
          <ion-label>Perfil</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonBadge]
})
export class TabsPage {
  readonly notifications = inject(NotificationsService);
}
