import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';


export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const expectedRole = route.data['role'];

  if(!auth.isAuthenticated()){
    return router.parseUrl('/login');
  }
  if(expectedRole && !auth.hasRole(expectedRole)){
    return router.parseUrl('/login');
  }
  
  return true;
};
