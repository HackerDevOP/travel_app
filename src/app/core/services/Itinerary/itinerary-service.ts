import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { IItineraryReq, IItineraryRes } from '../../../shared/models/ItinenaryDayModel';

@Service()
export class ItineraryService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.ItinenaryDays;
  readonly itinenaryDaysResource = httpResource<IItineraryRes>(() => this.url);

  loadItinenaryDays = computed(() => {
    const itinenaryDays = this.itinenaryDaysResource.value()?.Result ?? [];
    return itinenaryDays;
  });

  getItinenaryDay(id: number): Observable<IItineraryRes> {
    return this.http.get<IItineraryRes>(`${this.url}/${id}`);
  }

  createItinenaryDay(obj: IItineraryReq): Observable<IItineraryRes> {
    return this.http.post<IItineraryRes>(this.url, obj);
  }

  updateItinenaryDay(id: number, obj: IItineraryReq): Observable<IItineraryRes> {
    return this.http.put<IItineraryRes>(`${this.url}/${id}`, obj);
  }

  deleteItinenaryDay(id: number): Observable<IItineraryRes> {
    return this.http.delete<IItineraryRes>(`${this.url}/${id}`);
  }
}
