import { Component, input } from '@angular/core';
import { Result } from '../../models/TourPackageModel';
import { RouterLink } from '@angular/router';
import { EmptyState } from '../empty-state/empty-state';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterLink, CurrencyPipe, EmptyState],
  selector: 'app-tour-package-card',
  styleUrl: './tour-package-card.css',
  templateUrl: './tour-package-card.html',
})
export class TourPackageCard {
  tourPackage = input<Result[]>();
}
