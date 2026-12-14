import { Injectable, computed, inject, signal } from '@angular/core';
import { AppNotification } from '../models/models';
import { InteractionService } from './interaction.service';
import { SettingsService } from './settings.service';
import { StorageService } from './storage.service';

const KEY = 'iv_notifications';

const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();

const SEED: AppNotification[] = [
  { id: 1, type: 'breaking', title: 'Última hora', message: 'Nueva aula de robótica inaugurada en el centro.', date: minutesAgo(12), read: false, articleId: 1 },
  { id: 2, type: 'article', title: 'Nuevo artículo', message: 'Guía rápida: tu primera app híbrida con Ionic y Angular.', date: minutesAgo(180), read: false, articleId: 2 },
  { id: 3, type: 'system', title: 'Bienvenido a InfoVerne', message: 'Guarda tus artículos favoritos y léelos cuando quieras desde "Mi lista".', date: minutesAgo(60 * 26), read: true },
  { id: 4, type: 'article', title: 'Nuevo artículo', message: 'La Semana Cultural llena el patio de música y exposiciones.', date: minutesAgo(60 * 49), read: true, articleId: 3 },
  { id: 5, type: 'system', title: 'Consejo', message: 'Activa el modo oscuro desde tu perfil para leer mejor de noche.', date: minutesAgo(60 * 72), read: true }
];

/** Avisos que se "reciben en tiempo real" mientras la app está abierta. */
const LIVE_POOL: Omit<AppNotification, 'id' | 'date' | 'read'>[] = [
  { type: 'breaking', title: 'Última hora', message: 'El equipo de baloncesto gana la liga escolar por tercer año.', articleId: 4 },
  { type: 'article', title: 'Nuevo artículo', message: 'Opinión: ¿necesitamos tantas notificaciones en el móvil?', articleId: 5 },
  { type: 'article', title: 'Nuevo artículo', message: 'Jornada de puertas abiertas: así será la visita al centro.', articleId: 6 },
  { type: 'system', title: 'Comunidad', message: 'Ya está abierto el plazo para colaborar con la revista.' }
];

@Injectable({ providedIn: 'root' })
export class NotificationsService {
  private storage = inject(StorageService);
  private interaction = inject(InteractionService);
  private settings = inject(SettingsService);

  readonly items = signal<AppNotification[]>(this.storage.get<AppNotification[]>(KEY, SEED));
  readonly unreadCount = computed(() => this.items().filter((n) => !n.read).length);

  private liveTimer?: ReturnType<typeof setInterval>;
  private liveIndex = 0;

  /** Empieza a simular la llegada de avisos (cada 60 s) */
  startLiveFeed(intervalMs = 60_000): void {
    if (this.liveTimer) {
      return;
    }
    this.liveTimer = setInterval(() => this.pushLive(), intervalMs);
  }

  pushLive(): void {
    const base = LIVE_POOL[this.liveIndex % LIVE_POOL.length];
    this.liveIndex++;
    const notification: AppNotification = { ...base, id: Date.now(), date: new Date().toISOString(), read: false };
    this.update([notification, ...this.items()]);
    if (this.settings.pushNotifications()) {
      this.interaction.toast(`${notification.title}: ${notification.message}`, 'primary', 'flash');
    }
  }

  toggleRead(id: number): void {
    this.update(this.items().map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  }

  markRead(id: number): void {
    this.update(this.items().map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  markAllRead(): void {
    this.update(this.items().map((n) => ({ ...n, read: true })));
  }

  remove(id: number): void {
    this.update(this.items().filter((n) => n.id !== id));
  }

  clear(): void {
    this.update([]);
  }

  private update(items: AppNotification[]): void {
    this.items.set(items);
    this.storage.set(KEY, items);
  }
}
