import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReviewForm } from './review-form';

describe('ReviewForm', () => {
  let component: ReviewForm;
  let fixture: ComponentFixture<ReviewForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReviewForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('should reset the form after submitting a review', async () => {
  //   const emittedReview = jasmine.createSpy('emittedReview');
  //   component.clickReview.subscribe(emittedReview);
  //   fixture.componentRef.setInput('destinationId', 12);
  //   fixture.componentRef.setInput('tourPackageId', 34);
  //   component.reviewModel.set({
  //     Id: 0,
  //     DestinationId: 12,
  //     TourPackageId: 34,
  //     AuthorName: 'Alex',
  //     Rating: 5,
  //     Comment: 'Great trip',
  //     IsApproved: true,
  //   });
  //   component.reviewForm().markAsTouched();
  //   component.reviewForm().markAsDirty();

  //   component.review(new Event('submit'));
  //   await fixture.whenStable();

  //   expect(emittedReview).toHaveBeenCalledWith(
  //     jasmine.objectContaining({
  //       DestinationId: 12,
  //       TourPackageId: 34,
  //       AuthorName: 'Alex',
  //       Rating: 5,
  //       Comment: 'Great trip',
  //     }),
  //   );
  //   expect(component.reviewModel()).toEqual({
  //     Id: 0,
  //     DestinationId: 0,
  //     TourPackageId: 0,
  //     AuthorName: '',
  //     Rating: 0,
  //     Comment: '',
  //     IsApproved: true,
  //   });
  //   expect(component.reviewForm().touched()).toBe(false);
  //   expect(component.reviewForm().dirty()).toBe(false);
  // });
});
