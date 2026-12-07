import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField } from '@angular/forms/signals';
import { UserService } from '../../core/services/User/user-service';
import { IUserCreate, initUser, schemaUser, IUserUpdate, initUserUpdate, IUserRes, Result } from '../../shared/models/UserModel';
import { DatePipe } from '@angular/common';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [FormField, ErrorMessage, DatePipe],
  selector: 'app-customer',
  styleUrl: './customer.css',
  templateUrl: './customer.html',
})
export class Customer {
  // services
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  protected customerService = inject(UserService);
  // variables
  protected isUserModal = signal<boolean>(false);
  protected isUserEditMode = signal<boolean>(false);
  protected userModel = signal<IUserCreate>(initUser);
  protected userForm = form(this.userModel, schemaUser);

  protected userModelUpdate = signal<IUserUpdate>(initUserUpdate);
  protected userFormUpdate = form(this.userModelUpdate);

  upsert(event: SubmitEvent) {
    this.isUserEditMode() ? this.updateUser(event) : this.createUser(event);
  }

  createUser(event: SubmitEvent) {
    event.preventDefault();
    if (this.userForm().valid()) {
      const value = this.userForm().value();

      this.customerService
        .createUser(value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IUserRes) => {
            this.toast.success((res.Message))
            this.customerService.userResource.reload();
            this.cancelUser();
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });
    } else {
      this.userForm().markAsDirty();
      this.userForm().markAsTouched();
    }
  }

  updateUser(event: SubmitEvent) {
    event.preventDefault();
    if (this.userFormUpdate().valid()) {
      const updateValue = this.userFormUpdate().value();

      this.customerService
        .updateUser(updateValue.Id, updateValue)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IUserRes) => {
            this.toast.success(res.Message)
            this.customerService.userResource.reload();
            this.cancelUser();
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });
    } else {
      this.userFormUpdate().markAsDirty();
      this.userFormUpdate().markAsTouched();
    }
  }

  edit(obj: Result) {
    this.isUserEditMode.set(true);
    this.userModelUpdate.set({
      Role: obj.Role,
      Id: obj.Id,
      FullName: obj.FullName,
      Email: obj.Email,
      IsActive: obj.IsActive,
    });
    this.isUserModal.set(true);
  }
  delete(id: number) {
    const isConfirm = confirm('Are you sure want to remove this record.?');
    if (!isConfirm) return null;
    return this.customerService
      .deleteUser(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: IUserRes) => {
          this.toast.success(res.Message)
          this.customerService.userResource.reload();
        },
        error: (err: HttpErrorResponse) => {
          this.toast.error(err.message)
        },
      });
  }

  protected toggleUserModal() {
    this.isUserModal.update((prev) => !prev);
  }
  protected cancelUser() {
    this.isUserModal.set(false);
    this.isUserEditMode.set(false);
    this.userModel.set(initUser);
  }
}
