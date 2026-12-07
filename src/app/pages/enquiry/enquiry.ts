import {
  IEnquiryRes,
  IEnquiryUpdate,
  initEnquiry,
  schemaEnquiry,
} from './../../shared/models/EnquiryModel';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { EnquiryService } from '../../core/services/Enquiry/enquiry-service';
import { DatePipe } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';
import { DestinationService } from '../../core/services/Destination/destination-service';
import { TourPackageService } from '../../core/services/TourPackage/tour-package-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { app_keys } from '../../shared/directives/api_const';
import { IJWTResponse } from '../../shared/helper/jwt-decoder';
import { GetStorage } from '../../shared/helper/Storage';
import { Card } from '../../shared/components/card/card';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [DatePipe, FormField, ErrorMessage, Card],
  selector: 'app-enquiry',
  styleUrl: './enquiry.css',
  templateUrl: './enquiry.html',
})
export class Enquiry {
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  // services
  protected destinationService = inject(DestinationService);
  protected tourPackageService = inject(TourPackageService);
  protected enquiryService = inject(EnquiryService);
  // variables
  protected isEdit = signal<boolean>(false);
  protected enquiryModel = signal<IEnquiryUpdate>(initEnquiry);
  protected enquiryForm = form(this.enquiryModel, schemaEnquiry);
  protected model = signal<boolean>(false);

  /**
   *
   */
  constructor() {
    this.enquiryService.id = Number(this.loggedUser()?.nameid);
  }

  protected loggedUser = computed(() => {
    const user = GetStorage<IJWTResponse>(app_keys.USER);
    return user != null ? user : null;
  });
  protected tourPackageByDestination = computed(() => {
    const tour = this.tourPackageService.loadTourPackages();
    const dest = tour.filter((t) => t.DestinationId == this.enquiryModel().DestinationId);
    return dest;
  });

  protected destinationIsPublished = computed(() => {
    const dest = this.destinationService.loadDestinations();
    const isPublished = dest.filter((d) => d.IsPublished == true);
    return isPublished;
  });

  protected onUpsert(event: SubmitEvent) {
    event.preventDefault();
    if (this.enquiryForm().valid()) {
      const value = this.enquiryForm().value();
      value.UserId = Number(this.loggedUser()?.nameid);

      this.enquiryModel.update((prev) => ({
        ...prev,
        // FullName:this.singleUser()?.Result
      }));

      const service$ = this.isEdit()
        ? this.enquiryService.updateEnquiry(value.Id, value)
        : this.enquiryService.createEnquiry(value);

      service$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IEnquiryRes) => {
          this.toast.success(res.Message);
          this.enquiryService.enquiryResource.reload();
          this.model.set(false);
          this.isEdit.set(false);

        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
    } else {
      this.enquiryForm().markAsDirty();
      this.enquiryForm().markAsTouched();
    }
  }

  protected updateDestinationId(event: Event): void {
    const destinationId = Number((event.target as HTMLSelectElement).value);
    this.enquiryModel.update((model) => ({ ...model, DestinationId: destinationId }));
  }

  protected updateTourPackageId(event: Event): void {
    const tourPackageId = Number((event.target as HTMLSelectElement).value);
    this.enquiryModel.update((model) => ({ ...model, TourPackageId: tourPackageId }));
  }

  protected edit(obj: IEnquiryUpdate) {
    this.isEdit.set(true);
    this.enquiryModel.set({
      Id: obj.Id,
      UserId:obj.UserId,
      DestinationId: obj.DestinationId,
      TourPackageId: obj.TourPackageId,
      FullName: obj.FullName,
      Email: obj.Email,
      Phone: obj.Phone,
      TravelDate: obj.TravelDate,
      TravelersCount: obj.TravelersCount,
      Notes: obj.Notes,
      Status: obj.Status,
    });
    this.model.set(true);
  }

  protected delete(id: number) {
    const confirms = confirm('Are you sure want to delete this record?');
    if (confirms) {
      this.enquiryService
        .deleteEnquiry(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IEnquiryRes) => {
            this.toast.success(res.Message)
            this.enquiryService.enquiryResource.reload();
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });
    }
  }

  protected cancel() {
    this.model.set(false);
    this.isEdit.set(false);
  }

  protected toggleModel() {
    this.model.update((prev) => !prev);
    this.enquiryModel.set(initEnquiry);
  }
}
