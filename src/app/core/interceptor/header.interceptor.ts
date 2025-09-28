import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  // any request
let  _PLATFORM_ID = inject(PLATFORM_ID);
if(isPlatformBrowser(_PLATFORM_ID)){    
  if (localStorage.getItem('SocialToken') !== null) {
  req = req.clone({
      setHeaders:{token: localStorage.getItem('SocialToken')!}
  })
  }
}
  return next(req);
}; 




