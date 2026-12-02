import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { IFaqReq, IFaqRes } from '../../../shared/models/FaqModel';

@Service()
export class FaqService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.Faqs;
  readonly faqsResource = httpResource<IFaqRes>(() => this.url);

  loadFaqs = computed(() => {
    const faqs = this.faqsResource.value()?.Result ?? [];
    return faqs;
  });

  getFaq(id: number): Observable<IFaqRes> {
    return this.http.get<IFaqRes>(`${this.url}/${id}`);
  }

  createFaq(obj: IFaqReq): Observable<IFaqRes> {
    return this.http.post<IFaqRes>(this.url, obj);
  }

  updateFaq(id: number, obj: IFaqReq): Observable<IFaqRes> {
    return this.http.put<IFaqRes>(`${this.url}/${id}`, obj);
  }

  deleteFaq(id: number): Observable<IFaqRes> {
    return this.http.delete<IFaqRes>(`${this.url}/${id}`);
  }
}
