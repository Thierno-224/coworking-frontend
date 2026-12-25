import {
  ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';

import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { providePrimeNG } from 'primeng/config';
import base from '@primeuix/themes/aura/base';
import button from '@primeuix/themes/aura/button';
import card from '@primeuix/themes/aura/card';
import inputtext from '@primeuix/themes/aura/inputtext';
import password from '@primeuix/themes/aura/password';
import ripple from '@primeuix/themes/aura/ripple';
import tag from '@primeuix/themes/aura/tag';
import textarea from '@primeuix/themes/aura/textarea';
import toggleswitch from '@primeuix/themes/aura/toggleswitch';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: LOCALE_ID, useValue: 'fr-FR' },
    providePrimeNG({
      theme: {
        // Charger le thème uniquement pour les composants utilisés.
        preset: {
          ...base,
          components: { button, card, inputtext, password, ripple, tag, textarea, toggleswitch },
        },
        options: { darkModeSelector: false },
      },
    }),
  ],
};
