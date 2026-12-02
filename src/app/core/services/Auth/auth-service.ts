import { IAuthReq, IAuthRes } from './../../../shared/models/AuthModel';
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { api_endpoints, app_keys, base_api } from '../../../shared/directives/api_const';
import { BehaviorSubject, Observable } from 'rxjs';
import { IUserCreate, IUserRes } from '../../../shared/models/UserModel';
import { IJWTResponse } from '../../../shared/helper/jwt-decoder';
import { GetStorage } from '../../../shared/helper/Storage';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.Auth;

  private readonly userSubject = new BehaviorSubject<IJWTResponse | null>(GetStorage(app_keys.USER));
  readonly user$ = this.userSubject.asObservable();

  setUser(user: IJWTResponse | null) {
    this.userSubject.next(user);
  }

  login(obj: IAuthReq): Observable<IAuthRes> {
    return this.http.post<IAuthRes>(this.url, obj);
  }

  register(obj: IUserCreate): Observable<IUserRes> {
    return this.http.post<IUserRes>(base_api + api_endpoints.Users, obj);
  }
}
