import { Component, computed, DestroyRef, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TourPackageService } from '../../core/services/TourPackage/tour-package-service';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ReviewCard } from '../../shared/components/review-card/review-card';
import { ReviewForm } from '../../shared/components/review-form/review-form';
import { IReviewReq, IReviewRes } from '../../shared/models/ReviewModel';
import { ReviewService } from '../../core/services/Review/review-service';
import { HttpErrorResponse } from '@angular/common/http';
import { FaqService } from '../../core/services/Faq/faq-service';
import { FaqAccordion } from '../../shared/components/faq-accordion/faq-accordion';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [CurrencyPipe, RouterLink, ReviewCard, ReviewForm, DecimalPipe, FaqAccordion],
  selector: 'app-detailed-tour',
  styleUrl: './detailed-tour.css',
  templateUrl: './detailed-tour.html',
})
export class DetailedTour {
  // services
  private toast = inject(ToastService)
  private readonly destroyRef = inject(DestroyRef);
  protected route = inject(ActivatedRoute);
  protected tourPackageService = inject(TourPackageService);
  private readonly reviewService = inject(ReviewService);
  private readonly faqService = inject(FaqService);

  readonly tourFaqs = computed(() => {
    const faqs = this.faqService.loadFaqs();
    const pkgId = this.packageDetails()?.Destination.Id;
    const faqByPkgId = faqs.filter((f) => f.DestinationId === pkgId!);
    return faqByPkgId;
  });

  readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: '',
  });

  readonly packageDetails = computed(() => {
    const packages = this.tourPackageService.loadTourPackages();
    const currentSlug = this.slug().toLowerCase();

    if (!currentSlug) return undefined;

    return packages.find((p) => p.Slug?.toLowerCase() === currentSlug);
  });

  readonly averageRating = computed(() => {
    const reviews = this.packageDetails()?.Reviews ?? [];
    if (reviews.length === 0) return 0;

    const total = reviews.reduce((sum, review) => sum + (review.Rating ?? 0), 0);
    return total / reviews.length;
  });

  reviewSubmit(event: IReviewReq) {
    this.reviewService
      .createReview(event)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IReviewRes) => {
          this.toast.success(res.Message)
          this.tourPackageService.tourPackagesResource.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
  }
}
