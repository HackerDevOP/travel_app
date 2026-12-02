import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { brand_name } from '../../shared/directives/api_const';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../core/services/store/authStore';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../core/services/Auth/auth-service';
import { IJWTResponse } from '../../shared/helper/jwt-decoder';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit {
  // service
  private destroyRef = inject(DestroyRef);
  protected authStore = inject(AuthStore);
  private authService = inject(AuthService);

  // variables
  protected brandName: string = brand_name;
  protected loggedUser = signal<IJWTResponse | null>(null);

  ngOnInit(): void {
    this.authService.user$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res) => this.loggedUser.set(res));
  }

  logoff() {
    this.authStore.logoff();
  }
}
