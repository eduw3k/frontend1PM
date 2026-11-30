import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const api = environment.apiUrl;
  const token = sessionStorage.getItem('studium_token');

  if (!token || !req.url.startsWith(`${api}/`) || req.url === `${api}/api/login`) {
    return next(req);
  }

  const reqComToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });

  return next(reqComToken);
};