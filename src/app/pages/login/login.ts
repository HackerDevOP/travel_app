import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../core/services/store/authStore';
import { authSchema, IAuthReq, initAuth } from '../../shared/models/AuthModel';
import { form, FormField } from '@angular/forms/signals';
import { ErrorMessage } from '../../shared/components/error-message/error-message';
import { AuthService } from '../../core/services/Auth/auth-service';

@Component({
  imports: [RouterLink, ErrorMessage, FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private destroyRef = inject(DestroyRef);
  protected authStore = inject(AuthStore);
  private authService = inject(AuthService);

  protected loginModel = signal<IAuthReq>(initAuth);
  protected loginForm = form(this.loginModel, authSchema);

  login(event: SubmitEvent) {
    event.preventDefault();
    if (this.loginForm().valid()) {
      const value = this.loginForm().value();
      this.authStore.login(value);
    } else {
      this.loginForm().markAsDirty();
      this.loginForm().markAsTouched();
    }
  }
}
