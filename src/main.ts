import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { enableProdMode, LOCALE_ID } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouteReuseStrategy, withComponentInputBinding } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { environment } from './environments/environment';

registerLocaleData(localeEs);

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: LOCALE_ID, useValue: 'es' },
    provideIonicAngular({ backButtonText: '' }),
    // withComponentInputBinding: el parámetro :id llega como @Input() al componente
    provideRouter(routes, withComponentInputBinding())
  ]
}).catch((err) => console.error(err));
