import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { headerInterceptor } from './core/interceptor/header.interceptor';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { ToastrModule, provideToastr } from 'ngx-toastr';
import { NgxSpinnerModule } from "ngx-spinner";

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
     provideClientHydration() ,
     provideHttpClient(withFetch(),withInterceptors([headerInterceptor])),
     provideAnimations(),
     importProvidersFrom(ToastrModule , BrowserAnimationsModule , NgxSpinnerModule  ),
      // import any modal
     provideToastr({'positionClass': 'toast-bottom-right'}),

    ]
};
