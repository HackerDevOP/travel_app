import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TourPackageService } from '../../core/services/TourPackage/tour-package-service';
import { DestinationService } from '../../core/services/Destination/destination-service';
import { PartnerService } from '../../core/services/Partner/partner-service';
import {
  initTourPackage,
  ITourPackageReq,
  Result,
  schemaTourPackage,
} from '../../shared/models/TourPackageModel';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { IJWTResponse } from '../../shared/helper/jwt-decoder';
import { GetStorage } from '../../shared/helper/Storage';
import { app_keys } from '../../shared/directives/api_const';
import { ReviewService } from '../../core/services/Review/review-service';
import { TourPackageCard } from '../../shared/components/tour-package-card/tour-package-card';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [FormField, ErrorMessage, TourPackageCard],
  selector: 'app-tour-package',
  styleUrl: './tour-package.css',
  templateUrl: './tour-package.html',
})
export class TourPackage {
  // services
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  protected tourService = inject(TourPackageService);
  protected destinationService = inject(DestinationService);
  protected partnerService = inject(PartnerService);
  private reviewService = inject(ReviewService);

  // variables
  protected model = signal<boolean>(false);
  protected isEditMode = signal<boolean>(false);
  protected tourModel = signal<ITourPackageReq>(initTourPackage);
  protected tourForm = form(this.tourModel, schemaTourPackage);
  protected highlightInput = signal('');
  // protected loggedUser = signal<IJWTResponse|null>(null);

  protected loggedUser = computed(() => {
    const user = GetStorage<IJWTResponse>(app_keys.USER);
    return user != null ? user : null;
  });

  protected upsert(event: SubmitEvent) {
    event.preventDefault();
    if (!this.tourForm().valid()) {
      this.tourForm().markAsDirty();
      this.tourForm().markAsTouched();
      return;
    }

    const value = this.tourForm().value();
    const service$ = this.isEditMode()
      ? this.tourService.updateTourPackage(value.Id, value)
      : this.tourService.createTourPackage(value);

    service$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.toast.success(res.Message, 'Tour Package');
        this.tourService.tourPackagesResource.reload();
        this.cancel();
      },
      error: (err: HttpErrorResponse) => {
        this.toast.error(err.message);
      },
    });
  }

  protected edit(tour: Result) {
    this.isEditMode.set(true);
    this.tourModel.set({
      Id: tour.Id,
      DestinationId: tour.DestinationId,
      PartnerId: tour.PartnerId,
      Title: tour.Title,
      Summary: tour.Summary,
      Price: tour.Price,
      Currency: tour.Currency,
      DurationDays: tour.DurationDays,
      Category: tour.Category,
      CoverImageUrl: tour.CoverImageUrl,
      Highlights: [...tour.Highlights],
      IsFeatured: tour.IsFeatured,
      IsPublished: tour.IsPublished,
    });
    this.model.set(true);
  }

  protected delete(id: number) {
    if (!confirm('Are you sure you want to delete this tour package?')) {
      return;
    }

    this.tourService
      .deleteTourPackage(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.toast.success(res.Message);
          this.tourService.tourPackagesResource.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
  }

  protected updateDestinationId(event: Event): void {
    const destinationId = Number((event.target as HTMLSelectElement).value);
    this.tourModel.update((model) => ({ ...model, DestinationId: destinationId }));
  }

  protected updatePartnerId(event: Event): void {
    const partnerId = Number((event.target as HTMLSelectElement).value);
    this.tourModel.update((model) => ({ ...model, PartnerId: partnerId }));
  }

  protected updateHighlightInput(event: Event): void {
    this.highlightInput.set((event.target as HTMLInputElement).value);
  }

  protected addHighlight(): void {
    const highlight = this.highlightInput().trim();
    if (!highlight) {
      return;
    }

    this.tourModel.update((model) => ({
      ...model,
      Highlights: [...model.Highlights, highlight],
    }));
    this.highlightInput.set('');
  }

  protected removeHighlight(index: number): void {
    this.tourModel.update((model) => ({
      ...model,
      Highlights: model.Highlights.filter((_, highlightIndex) => highlightIndex !== index),
    }));
  }

  protected toggle() {
    this.model.update((prev) => !prev);
    if (this.model()) {
      this.tourModel.set({ ...initTourPackage, Highlights: [] });
    }
  }
  protected cancel() {
    this.model.set(false);
    this.isEditMode.set(false);
    this.highlightInput.set('');
    this.tourModel.set({ ...initTourPackage, Highlights: [] });
  }
}
