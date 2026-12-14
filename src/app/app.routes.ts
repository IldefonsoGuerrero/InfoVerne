import { Routes } from '@angular/router';
import { guestGuard } from './core/guards/guards';

export const routes: Routes = [
  {
    path: 'tabs',
    loadComponent: () => import('./pages/tabs/tabs.page').then((c) => c.TabsPage),
    children: [
      { path: 'home', loadComponent: () => import('./pages/home/home.page').then((c) => c.HomePage) },
      { path: 'article/:id', loadComponent: () => import('./pages/article-detail/article-detail.page').then((c) => c.ArticleDetailPage) },
      { path: 'saved', loadComponent: () => import('./pages/saved/saved.page').then((c) => c.SavedPage) },
      { path: 'notifications', loadComponent: () => import('./pages/notifications/notifications.page').then((c) => c.NotificationsPage) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile.page').then((c) => c.ProfilePage) },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login.page').then((c) => c.LoginPage)
  },
  { path: '', redirectTo: 'tabs/home', pathMatch: 'full' },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.page').then((c) => c.NotFoundPage) }
];
