import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
<<<<<<< HEAD
import { provideHttpClient } from '@angular/common/http';
=======
>>>>>>> 094a7c1efe3537cd8c4bdfb2dd8e2110cedf17e1

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
<<<<<<< HEAD
    provideRouter(routes),provideHttpClient()
=======
    provideRouter(routes)
>>>>>>> 094a7c1efe3537cd8c4bdfb2dd8e2110cedf17e1
  ]
};
