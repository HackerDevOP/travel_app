import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { IEnquiryCreate, IEnquiryRes, IEnquiryUpdate } from '../../../shared/models/EnquiryModel';

@Service()
export class EnquiryService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.Enquiry;
  readonly enquiryResource = httpResource<IEnquiryRes>(() => this.url);
  id: number = 0;
  loadEnquiry = computed(() => {
    const enquiry = this.enquiryResource.value()?.Result ?? [];
    return enquiry;
  });

  loadEnquiryByUserId = computed(() => {
    const enquiry = this.enquiryResource.value()?.Result ?? [];
    const enqById = enquiry.filter((e) => e.UserId == this.id);
    console.log(enqById);
    return enqById != null ? enqById : [];
  });

  getEnquiry(id: number): Observable<IEnquiryRes> {
    return this.http.get<IEnquiryRes>(`${this.url}/${id}`);
  }

  createEnquiry(obj: IEnquiryCreate): Observable<IEnquiryRes> {
    return this.http.post<IEnquiryRes>(this.url, obj);
  }

  updateEnquiry(id: number, obj: IEnquiryUpdate): Observable<IEnquiryRes> {
    return this.http.put<IEnquiryRes>(`${this.url}/${id}`, obj);
  }

  deleteEnquiry(id: number): Observable<IEnquiryRes> {
    return this.http.delete<IEnquiryRes>(`${this.url}/${id}`);
  }
}
