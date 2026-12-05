import { IUserCreate } from './../../../shared/models/UserModel';
import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { IUserRes, IUserUpdate } from '../../../shared/models/UserModel';
import { api_endpoints, base_api } from '../../../shared/directives/api_const';
import { Observable } from 'rxjs';

@Service()
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.Users;
  id = signal<number>(0);
  readonly userByIdResource = httpResource<IUserRes>(() => {
    const id = this.id();
    return id > 0 ? `${this.url}/${this.id()}` : undefined;
  });
  readonly userResource = httpResource<IUserRes>(() => this.url);

  loadUsers = computed(() => {
    const user = this.userResource.value()?.Result ?? [];
    return user;
  });

  userBasedEnquiry = computed(() => {
    const user = this.userByIdResource.value()?.Result;
    console.log(user);
    return user;
  });

  getUser(id: number): Observable<IUserRes> {
    return this.http.get<IUserRes>(`${this.url}/${id}`);
  }

  createUser(obj: IUserCreate): Observable<IUserRes> {
    return this.http.post<IUserRes>(this.url, obj);
  }

  updateUser(id: number, obj: IUserUpdate): Observable<IUserRes> {
    return this.http.put<IUserRes>(`${this.url}/${id}`, obj);
  }

  deleteUser(id: number): Observable<IUserRes> {
    return this.http.delete<IUserRes>(`${this.url}/${id}`);
  }
}
