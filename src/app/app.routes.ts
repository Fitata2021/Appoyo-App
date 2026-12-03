import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'welcome',
    loadComponent: () =>
      import('./welcome/welcome.page').then((m) => m.WelcomePage),
  },
  {
    path: 'privacidad',
    loadComponent: () =>
      import('./privacidad/privacidad.page').then((m) => m.PrivacidadPage),
  },
  {
    path: 'mood',
    loadComponent: () => import('./mood/mood.page').then((m) => m.MoodPage),
  },
  {
    path: 'support',
    loadComponent: () =>
      import('./support/support.page').then((m) => m.SupportPage),
  },
  {
    path: 'chat',
    loadComponent: () => import('./chat/chat.page').then((m) => m.ChatPage),
  },
  {
    path: 'diary',
    loadComponent: () => import('./diary/diary.page').then((m) => m.DiaryPage),
  },
  {
    path: 'diary-history',
    loadComponent: () =>
      import('./diary-history/diary-history.page').then(
        (m) => m.DiaryHistoryPage,
      ),
  },
  {
    path: 'blog',
    loadComponent: () => import('./blog/blog.page').then((m) => m.BlogPage),
  },
  {
    path: 'history',
    loadComponent: () =>
      import('./history/history.page').then((m) => m.HistoryPage),
  },
  {
    path: 'ayuda',
    loadComponent: () => import('./ayuda/ayuda.page').then((m) => m.AyudaPage),
  },
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full',
  },
];
