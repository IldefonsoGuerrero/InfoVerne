import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { IonAvatar, IonBadge, IonIcon, IonItem, IonLabel, IonList, IonMenuToggle, IonToggle } from '@ionic/angular/standalone';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationsService } from '../../../core/services/notifications.service';
import { SettingsService } from '../../../core/services/settings.service';
import { InteractionService } from '../../../core/services/interaction.service';
import { InitialsPipe } from '../../pipes/initials.pipe';

interface MenuItem {
  name: string;
  link: string;
  icon: string;
}

@Component({
  selector: 'app-sidemenu',
  standalone: true,
  templateUrl: './sidemenu.component.html',
  styleUrls: ['./sidemenu.component.scss'],
  imports: [RouterLink, RouterLinkActive, IonList, IonItem, IonLabel, IonIcon, IonMenuToggle, IonBadge, IonToggle, IonAvatar, InitialsPipe]
})
export class SidemenuComponent {
  readonly auth = inject(AuthService);
  readonly notifications = inject(NotificationsService);
  readonly settings = inject(SettingsService);
  private interaction = inject(InteractionService);
  private router = inject(Router);

  readonly menu: MenuItem[] = [
    { name: 'Portada', link: '/tabs/home', icon: 'newspaper-outline' },
    { name: 'Mi lista', link: '/tabs/saved', icon: 'bookmarks-outline' },
    { name: 'Avisos', link: '/tabs/notifications', icon: 'notifications-outline' },
    { name: 'Mi perfil', link: '/tabs/profile', icon: 'person-circle-outline' }
  ];

  onDarkChange(ev: CustomEvent): void {
    this.settings.setDarkMode(ev.detail.checked);
  }

  async logout(): Promise<void> {
    const ok = await this.interaction.confirm('Cerrar sesión', '¿Seguro que quieres salir de tu cuenta?', 'Salir');
    if (ok) {
      this.auth.logout();
      this.interaction.toast('Sesión cerrada', 'medium');
      this.router.navigateByUrl('/tabs/home');
    }
  }
}
