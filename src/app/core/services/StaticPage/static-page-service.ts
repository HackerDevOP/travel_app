import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { IStaticFileReq, IStaticFileRes } from '../../../shared/models/StaticFileModel';

@Service()
export class StaticPageService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.StaticPages;
  readonly staticPagesResource = httpResource<IStaticFileRes>(() => this.url);

  loadStaticPages = computed(() => {
    const staticPages = this.staticPagesResource.value()?.Result ?? [];
    return staticPages;
  });

  getStaticPage(id: number): Observable<IStaticFileRes> {
    return this.http.get<IStaticFileRes>(`${this.url}/${id}`);
  }

  createStaticPage(obj: IStaticFileReq): Observable<IStaticFileRes> {
    return this.http.post<IStaticFileRes>(this.url, obj);
  }

  updateStaticPage(id: number, obj: IStaticFileReq): Observable<IStaticFileRes> {
    return this.http.put<IStaticFileRes>(`${this.url}/${id}`, obj);
  }

  deleteStaticPage(id: number): Observable<IStaticFileRes> {
    return this.http.delete<IStaticFileRes>(`${this.url}/${id}`);
  }
}
