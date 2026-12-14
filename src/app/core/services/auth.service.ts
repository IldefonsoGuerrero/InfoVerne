import { Injectable, computed, inject, signal } from '@angular/core';
import { Category, Session, User } from '../models/models';
import { StorageService } from './storage.service';

const USERS_KEY = 'iv_users';
const SESSION_KEY = 'iv_session';

const DEMO_USER: User = {
  id: 1,
  name: 'Lector Demo',
  email: 'lector@infoverne.es',
  password: '123456',
  bio: 'Lector habitual de InfoVerne. Me interesan la tecnología y la cultura.',
  favoriteCategory: 'Tecnología',
  createdAt: new Date().toISOString()
};

/**
 * Autenticación SIMULADA en local (localStorage) para poder probar la app sin backend.
 * Para producción hay que sustituirla por un proveedor real (Firebase Auth, API propia...)
 * y nunca guardar contraseñas en claro.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private storage = inject(StorageService);

  readonly session = signal<Session | null>(this.storage.get<Session | null>(SESSION_KEY, null));
  readonly isLogged = computed(() => !!this.session());

  private get users(): User[] {
    const users = this.storage.get<User[]>(USERS_KEY, []);
    if (!users.length) {
      this.storage.set(USERS_KEY, [DEMO_USER]);
      return [DEMO_USER];
    }
    return users;
  }

  private latency(): Promise<void> {
    return new Promise((r) => setTimeout(r, 700));
  }

  async login(email: string, password: string): Promise<void> {
    await this.latency();
    const user = this.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
    if (!user) {
      throw new Error('Correo o contraseña incorrectos');
    }
    this.setSession(user);
  }

  async register(name: string, email: string, password: string): Promise<void> {
    await this.latency();
    const users = this.users;
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error('Ya existe una cuenta con ese correo');
    }
    const user: User = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      bio: '',
      favoriteCategory: '',
      createdAt: new Date().toISOString()
    };
    this.storage.set(USERS_KEY, [...users, user]);
    this.setSession(user);
  }

  async updateProfile(data: { name: string; bio: string; favoriteCategory: Category | '' }): Promise<void> {
    await this.latency();
    const current = this.session();
    if (!current) {
      throw new Error('No hay sesión activa');
    }
    const users = this.users.map((u) => (u.id === current.id ? { ...u, ...data } : u));
    this.storage.set(USERS_KEY, users);
    this.setSession(users.find((u) => u.id === current.id)!);
  }

  logout(): void {
    this.session.set(null);
    this.storage.remove(SESSION_KEY);
  }

  private setSession(user: User): void {
    const { password, ...session } = user;
    this.session.set(session);
    this.storage.set(SESSION_KEY, session);
  }
}
