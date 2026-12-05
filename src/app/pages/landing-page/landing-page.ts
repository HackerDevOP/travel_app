import { Component, computed, inject } from '@angular/core';
import { TourPackageCard } from '../../shared/components/tour-package-card/tour-package-card';
import { TourPackageService } from '../../core/services/TourPackage/tour-package-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [TourPackageCard, RouterLink],
  selector: 'app-landing-page',
  styleUrl: './landing-page.css',
  templateUrl: './landing-page.html',
})
export class LandingPage {
  protected readonly tourService = inject(TourPackageService);

  protected featuredTours = computed(() => {
    const tours = this.tourService.loadTourPackages();
    const isFeatured = tours.filter((t) => t.IsFeatured == true);
    return isFeatured;
  });

  protected tour = computed(() => {
    const tours = this.tourService.loadTourPackages();
    const isFeatured = tours.filter((t) => t.IsFeatured == true);
    return isFeatured;
  });
}
