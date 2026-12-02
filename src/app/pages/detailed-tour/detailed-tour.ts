import { Component, computed, DestroyRef, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TourPackageService } from '../../core/services/TourPackage/tour-package-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-detailed-tour',
  styleUrl: './detailed-tour.css',
  templateUrl: './detailed-tour.html',
})
export class DetailedTour{
  // services
  private readonly destroyRef = inject(DestroyRef);
  protected route = inject(ActivatedRoute);
  protected tourPackageService = inject(TourPackageService);

  // 1. Reactive signal for :slug (matches { path: 'packages/:slug' } in app.routes.ts)
  readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' }
  );

  // 2. Automatically recomputes when either loadTourPackages() or slug() updates
  readonly packageDetails = computed(() => {
    const packages = this.tourPackageService.loadTourPackages();
    const currentSlug = this.slug().toLowerCase();

    if (!currentSlug) return undefined;

    return packages.find((p) => p.Slug?.toLowerCase() === currentSlug);
  });
}
