import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { ITourPackageReq, ITourPackageRes } from '../../../shared/models/TourPackageModel';

@Service()
export class TourPackageService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.TourPackages;
  readonly tourPackagesResource = httpResource<ITourPackageRes>(() => this.url);

  loadTourPackages = computed(() => {
    const tourPackages = this.tourPackagesResource.value()?.Result ?? [];
    return tourPackages;
  });

  getTourPackage(id: number): Observable<ITourPackageRes> {
    return this.http.get<ITourPackageRes>(`${this.url}/${id}`);
  }

  createTourPackage(obj: ITourPackageReq): Observable<ITourPackageRes> {
    return this.http.post<ITourPackageRes>(this.url, obj);
  }

  updateTourPackage(id: number, obj: ITourPackageReq): Observable<ITourPackageRes> {
    return this.http.put<ITourPackageRes>(`${this.url}/${id}`, obj);
  }

  deleteTourPackage(id: number): Observable<ITourPackageRes> {
    return this.http.delete<ITourPackageRes>(`${this.url}/${id}`);
  }
}
