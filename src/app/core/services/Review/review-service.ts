import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { base_api, api_endpoints } from '../../../shared/directives/api_const';
import { IReviewReq, IReviewRes } from '../../../shared/models/ReviewModel';

@Service()
export class ReviewService {
  private readonly http = inject(HttpClient);
  private readonly url = base_api + api_endpoints.Reviews;
  readonly reviewsResource = httpResource<IReviewRes>(() => this.url);

  loadReviews = computed(() => {
    const reviews = this.reviewsResource.value()?.Result ?? [];
    return reviews;
  });

  getReview(id: number): Observable<IReviewRes> {
    return this.http.get<IReviewRes>(`${this.url}/${id}`);
  }

  createReview(obj: IReviewReq): Observable<IReviewRes> {
    return this.http.post<IReviewRes>(this.url, obj);
  }

  updateReview(id: number, obj: IReviewReq): Observable<IReviewRes> {
    return this.http.put<IReviewRes>(`${this.url}/${id}`, obj);
  }

  deleteReview(id: number): Observable<IReviewRes> {
    return this.http.delete<IReviewRes>(`${this.url}/${id}`);
  }
}
