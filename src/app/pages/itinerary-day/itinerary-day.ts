import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ItineraryService } from '../../core/services/Itinerary/itinerary-service';
import {
  IItineraryReq,
  IItineraryRes,
  initItinerary,
  Result,
  schemaItinerary,
} from '../../shared/models/ItinenaryDayModel';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TourPackageService } from '../../core/services/TourPackage/tour-package-service';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [FormField, ErrorMessage],
  selector: 'app-itinerary-day',
  styleUrl: './itinerary-day.css',
  templateUrl: './itinerary-day.html',
})
export class ItineraryDay {
  // services
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  protected dayService = inject(ItineraryService);
  protected tourPackageService = inject(TourPackageService);

  // variables
  protected dayModel = signal<IItineraryReq>(initItinerary);
  protected dayForm = form(this.dayModel, schemaItinerary);
  protected modal = signal<boolean>(false);
  protected isEdit = signal<boolean>(false);

  protected upsert(event: SubmitEvent) {
    event.preventDefault();
    if (this.dayForm().valid()) {
      const value = this.dayForm().value();

      const service$ = this.isEdit()
        ? this.dayService.updateItinenaryDay(value.Id, value)
        : this.dayService.createItinenaryDay(value);

      service$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IItineraryRes) => {
          this.toast.success(res.Message);
          this.cancel();
          this.dayService.itinenaryDaysResource.reload();
        },
      });
    } else {
      this.dayForm().markAsDirty();
      this.dayForm().markAsTouched();
    }
  }

  protected updateTourPackageId(event: Event) {
    const tourId = Number((event.target as HTMLSelectElement).value);
    this.dayModel.update((model) => ({ ...model, TourPackageId: tourId }));
  }

  protected edit(obj: Result) {
    this.isEdit.set(true);
    this.dayModel.set({
      Id: obj.Id,
      TourPackageId: obj.TourPackageId,
      DayNumber: obj.DayNumber,
      Title: obj.Title,
      Description: obj.Description,
      MediaUrl: obj.MediaUrl,
      MealsIncluded: obj.MealsIncluded,
    });
    this.modal.set(true);
  }

  protected delete(id: number) {
    const isConfirm = confirm('Are you sure want to remove this record.?');
    if (isConfirm) {
      this.dayService
        .deleteItinenaryDay(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IItineraryRes) => {
            this.toast.success(res.Message);
            this.dayService.itinenaryDaysResource.reload();
          },
        });
    }
  }

  protected cancel() {
    this.isEdit.set(false);
    this.modal.set(false);
    this.dayModel.set(initItinerary);
  }

  protected toggle() {
    this.modal.update((prev) => !prev);
  }
}
