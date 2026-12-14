export type Category = 'Centro' | 'Tecnología' | 'Cultura' | 'Deporte' | 'Opinión';

export const CATEGORIES: Category[] = ['Centro', 'Tecnología', 'Cultura', 'Deporte', 'Opinión'];

export interface Article {
  id: number;
  title: string;
  summary: string;
  content: string[];
  category: Category;
  author: string;
  /** Fecha ISO */
  date: string;
  /** Semilla para la imagen de portada */
  imageSeed: string;
  readMinutes: number;
}

export type NotificationType = 'breaking' | 'article' | 'system';

export interface AppNotification {
  id: number;
  title: string;
  message: string;
  type: NotificationType;
  /** Fecha ISO */
  date: string;
  read: boolean;
  articleId?: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  bio: string;
  favoriteCategory: Category | '';
  createdAt: string;
}

export type Session = Omit<User, 'password'>;

export interface Preferences {
  darkMode: boolean | null;
  pushNotifications: boolean;
}
