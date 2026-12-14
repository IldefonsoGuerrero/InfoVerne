import { Component, OnInit, inject } from '@angular/core';
import { IonApp, IonContent, IonHeader, IonIcon, IonMenu, IonRouterOutlet, IonSplitPane, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { IoniconsService } from './core/services/ionicons.service';
import { NotificationsService } from './core/services/notifications.service';
import { SettingsService } from './core/services/settings.service';
import { SidemenuComponent } from './shared/components/sidemenu/sidemenu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: 'app.component.html',
  imports: [IonApp, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonRouterOutlet, IonIcon, SidemenuComponent]
})
export class AppComponent implements OnInit {
  private icons = inject(IoniconsService);
  private settings = inject(SettingsService);
  private notifications = inject(NotificationsService);

  constructor() {
    this.icons.loadIcons();
    this.settings.init();
  }

  ngOnInit(): void {
    this.notifications.startLiveFeed();
  }
}
