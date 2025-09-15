import { HttpInterceptorFn } from '@angular/common/http';

export const baseUrlInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const apiReq = req.clone({
    url: `http://localhost:8080${req.url}`,
  });
  return next(apiReq);
};
