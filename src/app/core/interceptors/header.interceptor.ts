import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { environment } from '../../../environments/environment';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {



  const isBackendRequest =
    req.url === environment.baseUrl ||
    req.url.startsWith(environment.baseUrl + '/');

  if (isBackendRequest) {
    req = req.clone({
      withCredentials: true
    });
  }


  return next(req);
};
