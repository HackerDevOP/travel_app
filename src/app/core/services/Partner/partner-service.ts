import { IPartnerReq } from './../../../shared/models/PartnerModel';
import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { IPartnerRes } from '../../../shared/models/PartnerModel';

@Service()
export class PartnerService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.Partners;
  readonly partnersResource = httpResource<IPartnerRes>(() => this.url);

  loadPartners = computed(() => {
    const partners = this.partnersResource.value()?.Result ?? [];
    return partners;
  });

  getPartner(id: number): Observable<IPartnerRes> {
    return this.http.get<IPartnerRes>(`${this.url}/${id}`);
  }

  createPartner(obj: IPartnerReq): Observable<IPartnerRes> {
    return this.http.post<IPartnerRes>(this.url, obj);
  }

  updatePartner(id: number, obj: IPartnerReq): Observable<IPartnerRes> {
    return this.http.put<IPartnerRes>(`${this.url}/${id}`, obj);
  }

  deletePartner(id: number): Observable<IPartnerRes> {
    return this.http.delete<IPartnerRes>(`${this.url}/${id}`);
  }
}
