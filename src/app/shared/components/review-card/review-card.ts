import { Component, input } from '@angular/core';
import { Review } from '../../models/TourPackageModel';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-review-card',
  styleUrl: './review-card.css',
  templateUrl: './review-card.html',
})
export class ReviewCard {
  reviews = input<Review>();
}
