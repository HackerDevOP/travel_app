import { Component, DestroyRef, inject, signal } from '@angular/core';
import {
  initPartner,
  IPartnerReq,
  IPartnerRes,
  PResult,
  schemaPartner,
} from '../../shared/models/PartnerModel';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField } from '@angular/forms/signals';
import { PartnerService } from '../../core/services/Partner/partner-service';
import { DatePipe } from '@angular/common';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [FormField, ErrorMessage, DatePipe],
  selector: 'app-partner',
  styleUrl: './partner.css',
  templateUrl: './partner.html',
})
export class Partner {
  // services
  private toast = inject(ToastService)
  protected partnerService = inject(PartnerService);
  private destroyRef = inject(DestroyRef);
  // variables
  protected isPartnerModal = signal<boolean>(false);
  protected isPartnerEditMode = signal<boolean>(false);
  protected partnerModel = signal<IPartnerReq>(initPartner);
  protected partnerForm = form(this.partnerModel, schemaPartner);

  upsertPartner(event: SubmitEvent) {
    event.preventDefault();
    if (this.partnerForm().valid()) {
      const value = this.partnerForm().value();

      const service$ = this.isPartnerEditMode()
        ? this.partnerService.updatePartner(value.Id, value)
        : this.partnerService.createPartner(value);

      service$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res: IPartnerRes) => {
          this.toast.success(res.Message)
          this.partnerService.partnersResource.reload();
          this.cancelPartner();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
    } else {
      this.partnerForm().markAsDirty();
      this.partnerForm().markAsTouched();
    }
  }

  editPartner(obj: PResult) {
    this.isPartnerEditMode.set(true);
    this.partnerModel.set({
      Id: obj.Id,
      CompanyName: obj.CompanyName,
      ContactName: obj.ContactName,
      Email: obj.Email,
      PasswordHash: '',
      IsActive: obj.IsActive,
    });
    this.isPartnerModal.set(true);
  }

  deletePartner(id: number) {
    const isConfirm = confirm('Are you sure want to remove this record.?');
    if (isConfirm) {
      this.partnerService
        .deletePartner(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IPartnerRes) => {
            this.toast.success(res.Message)
            this.partnerService.partnersResource.reload();
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });
    }
  }

  protected togglePartnerModal() {
    this.isPartnerModal.update((prev) => !prev);
  }

  protected cancelPartner() {
    this.isPartnerModal.set(false);
    this.isPartnerEditMode.set(false);
    this.partnerModel.set(initPartner);
  }
}
