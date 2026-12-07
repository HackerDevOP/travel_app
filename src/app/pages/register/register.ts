import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../core/services/User/user-service';
import { initUser, IUserCreate, IUserRes, schemaUser } from '../../shared/models/UserModel';
import { form, FormField } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { ToastService } from '../../core/services/toast/toaster-service';

@Component({
  imports: [RouterLink, FormField, ErrorMessage],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  // services
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  protected registerService = inject(UserService);
  protected route = inject(Router);

  // variables
  protected registerModel = signal<IUserCreate>(initUser);
  protected registerForm = form(this.registerModel, schemaUser);

  protected register(event: SubmitEvent) {
    event.preventDefault();
    if (this.registerForm().valid()) {
      const value = this.registerForm().value();

      this.registerService
        .createUser(value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res: IUserRes) => {
            this.toast.success(res.Message)
            this.route.navigate(['login']);
            this.registerModel.set(initUser);
          },
          error: (err: HttpErrorResponse) => {
            this.toast.error(err.message)
          },
        });
    } else {
      this.registerForm().markAsDirty();
      this.registerForm().markAsTouched();
    }
  }
}
