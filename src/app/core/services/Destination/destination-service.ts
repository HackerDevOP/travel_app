import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { IDestinationReq, IDestinationRes } from '../../../shared/models/DestinationModel';

@Service()
export class DestinationService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.Destinations;
  readonly destinationsResource = httpResource<IDestinationRes>(() => this.url);

  loadDestinations = computed(() => {
    const destinations = this.destinationsResource.value()?.Result ?? [];
    return destinations;
  });

  getDestination(id: number): Observable<IDestinationRes> {
    return this.http.get<IDestinationRes>(`${this.url}/${id}`);
  }

  createDestination(obj: IDestinationReq): Observable<IDestinationRes> {
    return this.http.post<IDestinationRes>(this.url, obj);
  }

  updateDestination(id: number, obj: IDestinationReq): Observable<IDestinationRes> {
    return this.http.put<IDestinationRes>(`${this.url}/${id}`, obj);
  }

  deleteDestination(id: number): Observable<IDestinationRes> {
    return this.http.delete<IDestinationRes>(`${this.url}/${id}`);
  }
}
