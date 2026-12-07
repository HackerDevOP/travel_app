import { Component, input, output, signal } from '@angular/core';
import { initReview, IReviewReq, schemaReview } from '../../models/ReviewModel';
import { form, FormField, submit } from '@angular/forms/signals';
import { ErrorMessage } from '../error-message/error-message';

@Component({
  imports: [FormField, ErrorMessage],
  selector: 'app-review-form',
  styleUrl: './review-form.css',
  templateUrl: './review-form.html',
})
export class ReviewForm {
  clickReview = output<IReviewReq>();

  readonly destinationId = input<number>(0);
  readonly tourPackageId = input<number>(0);

  readonly reviewModel = signal<IReviewReq>(initReview);
  readonly reviewForm = form(this.reviewModel, schemaReview);
  readonly ratings = [1, 2, 3, 4, 5] as const;

  setRating(star: number): void {
    this.reviewModel.update((prev) => ({ ...prev, Rating: star }));
  }

  review(event: Event) {
    event.preventDefault();

    submit(this.reviewForm, async (field) => {
      const payload: IReviewReq = {
        ...field().value(),
        DestinationId: this.destinationId(),
        TourPackageId: this.tourPackageId(),
      };

      this.clickReview.emit(payload);
      this.reviewForm().reset({ ...initReview });
    });
  }
}
