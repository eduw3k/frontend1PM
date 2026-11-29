import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const api = 'http://localhost:8081';
  const token = sessionStorage.getItem('studium_token');

  if (!token || !req.url.startsWith(`${api}/`) || req.url === `${api}/api/login`) {
    return next(req);
  }

  const reqComToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });

  return next(reqComToken);
};