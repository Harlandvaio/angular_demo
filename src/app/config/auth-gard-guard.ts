import { CanActivateFn } from '@angular/router';
import { TokenService } from '../service/token-service';
import { inject } from '@angular/core';

export const authGardGuard: CanActivateFn = (route, state) => {
  const tokenSvc = inject(TokenService);
  if (tokenSvc.isLogin()) {
    return true;
  } else {
    return false;
  }
};
