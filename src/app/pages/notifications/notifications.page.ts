import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonBadge, IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonItemOption, IonItemOptions,
  IonItemSliding, IonLabel, IonList, IonListHeader, IonMenuButton, IonNote, IonTitle, IonToolbar
} from '@ionic/angular/standalone';
import { AppNotification, NotificationType } from '../../core/models/models';
import { InteractionService } from '../../core/services/interaction.service';
import { NotificationsService } from '../../core/services/notifications.service';
import { TimeAgoPipe } from '../../shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-notifications',
  standalone: true,
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
  imports: [
    TimeAgoPipe,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonButton, IonIcon, IonContent, IonList,
    IonListHeader, IonItem, IonItemSliding, IonItemOptions, IonItemOption, IonLabel, IonBadge, IonNote
  ]
})
export class NotificationsPage {
  readonly service = inject(NotificationsService);
  private interaction = inject(InteractionService);
  private router = inject(Router);

  iconOf(type: NotificationType): string {
    return { breaking: 'flash', article: 'newspaper-outline', system: 'information-circle-outline' }[type];
  }

  colorOf(type: NotificationType): string {
    return { breaking: 'tertiary', article: 'secondary', system: 'medium' }[type];
  }

  open(n: AppNotification): void {
    this.service.markRead(n.id);
    if (n.articleId) {
      this.router.navigate(['/tabs/article', n.articleId]);
    }
  }

  async toggleRead(sliding: IonItemSliding, n: AppNotification): Promise<void> {
    await sliding.close();
    this.service.toggleRead(n.id);
  }

  async remove(sliding: IonItemSliding, n: AppNotification): Promise<void> {
    await sliding.close();
    this.service.remove(n.id);
    this.interaction.toast('Aviso eliminado', 'medium', 'trash-outline');
  }

  markAll(): void {
    this.service.markAllRead();
    this.interaction.toast('Todos los avisos marcados como leídos', 'success', 'checkmark-done-outline');
  }

  async clear(): Promise<void> {
    const ok = await this.interaction.confirm('Borrar avisos', '¿Eliminar todos los avisos? Esta acción no se puede deshacer.', 'Borrar');
    if (ok) {
      this.service.clear();
    }
  }

  /** Para poder probar el aviso "en tiempo real" sin esperar al temporizador */
  simulate(): void {
    this.service.pushLive();
  }
}
