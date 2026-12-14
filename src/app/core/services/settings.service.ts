import { Injectable, inject, signal } from '@angular/core';
import { Preferences } from '../models/models';
import { StorageService } from './storage.service';

const KEY = 'iv_prefs';

/** Preferencias del usuario: modo oscuro y avisos push. Se guardan entre sesiones. */
@Injectable({ providedIn: 'root' })
export class SettingsService {
  private storage = inject(StorageService);

  private prefs = this.storage.get<Preferences>(KEY, { darkMode: null, pushNotifications: true });

  readonly darkMode = signal<boolean>(false);
  readonly pushNotifications = signal<boolean>(this.prefs.pushNotifications);

  init(): void {
    // Si el usuario nunca eligió, se respeta el ajuste del sistema (y se sigue su cambio).
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    this.applyDark(this.prefs.darkMode ?? media.matches);
    media.addEventListener('change', (e) => {
      if (this.prefs.darkMode === null) {
        this.applyDark(e.matches);
      }
    });
  }

  setDarkMode(value: boolean): void {
    this.prefs.darkMode = value;
    this.persist();
    this.applyDark(value);
  }

  setPush(value: boolean): void {
    this.prefs.pushNotifications = value;
    this.pushNotifications.set(value);
    this.persist();
  }

  private applyDark(value: boolean): void {
    this.darkMode.set(value);
    document.documentElement.classList.toggle('ion-palette-dark', value);
  }

  private persist(): void {
    this.storage.set(KEY, this.prefs);
  }
}
