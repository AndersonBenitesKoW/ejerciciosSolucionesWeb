import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { Appcomponent } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


bootstrapApplication(Appcomponent, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    provideRouter(routes)
  ]
}).catch((err) => console.error(err));
// src/main.ts
