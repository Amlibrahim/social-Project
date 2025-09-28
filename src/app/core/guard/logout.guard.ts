import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const logoutGuard: CanActivateFn = (route, state) => {
const _router = inject(Router);
if(typeof localStorage !== 'undefined'){
  if (localStorage.getItem('SocialToken') !== null) {
    _router.navigate(['/timeLine']);
    return false;
  }  
else{
 
  return true
}}
return false 
};
