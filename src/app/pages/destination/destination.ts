import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DestinationService } from '../../core/services/Destination/destination-service';
import {
  IDestinationReq,
  IDestinationRes,
  initDestination,
  Result,
  schemaDestination,
} from '../../shared/models/DestinationModel';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [FormField, ErrorMessage],
  selector: 'app-destination',
  styleUrl: './destination.css',
  templateUrl: './destination.html',
})
export class Destination {
  // services
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  protected destinationService = inject(DestinationService);
  // variables
  protected destinationModel = signal<IDestinationReq>(initDestination);
  protected destinationForm = form(this.destinationModel, schemaDestination);
  protected isEdit = signal<boolean>(false);
  protected model = signal<boolean>(false);

  upsert(event: SubmitEvent) {
    event.preventDefault();
    if (this.destinationForm().valid()) {
      const value = this.destinationForm().value();

      const service$ = this.isEdit()
        ? this.destinationService.updateDestination(value.Id, value)
        : this.destinationService.createDestination(value);
      service$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IDestinationRes) => {
          this.toast.error(res.Message);
          this.destinationService.destinationsResource.reload();
          this.cancel();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
    } else {
      this.destinationForm().markAsDirty();
      this.destinationForm().markAsTouched();
    }
  }

  edit(obj: Result) {
    this.destinationModel.set({
      Id: obj.Id,
      Name: obj.Name,
      HeroTitle: obj.HeroTitle,
      HeroSubtitle: obj.HeroSubtitle,
      HeroMediaUrl: obj.HeroMediaUrl,
      HeroMediaType: obj.HeroMediaType,
      ShowFilters: obj.ShowFilters,
      ShowReviews: obj.ShowReviews,
      ShowFaqs: obj.ShowFaqs,
      ShowEnquiryForm: obj.ShowEnquiryForm,
      IsPublished: obj.IsPublished,
    });
    this.isEdit.set(true);
    this.model.set(true);
  }

  delete(id: number) {
    const isDelete = confirm('Are you sure want to delete this record?.');
    if (!isDelete) return null;
    return this.destinationService
      .deleteDestination(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IDestinationRes) => {
          this.toast.success(res.Message);
          this.destinationService.destinationsResource.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message);
        },
      });
  }

  cancel() {
    this.isEdit.set(false);
    this.model.set(false);
    this.destinationModel.set(initDestination);
  }
  toggle() {
    this.model.set(true);
    this.isEdit.set(false);
  }
}
