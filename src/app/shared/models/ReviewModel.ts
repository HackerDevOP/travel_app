import { required, schema } from '@angular/forms/signals';

export interface IReviewRes {
  Status: boolean;
  Message: string;
  Result: Result[];
}

export interface Result {
  Id: number;
  AuthorName: string;
  Rating: number;
  Comment: string;
  IsApproved: boolean;
  CreatedAt: string;
  DestinationId: number;
  DestinationName: string;
  DestinationSlug: string;
  TourPackageId: number;
  TourPackageTitle: string;
  TourPackageSlug: string;
}

export interface IReviewReq {
  Id: number;
  DestinationId: number;
  TourPackageId: number;
  AuthorName: string;
  Rating: number;
  Comment: string;
  IsApproved: boolean;
}

export const initReview: IReviewReq = {
  Id: 0,
  DestinationId: 0,
  TourPackageId: 0,
  AuthorName: '',
  Rating: 0,
  Comment: '',
  IsApproved: true,
};

export const schemaReview = schema<IReviewReq>((root) => {
  (required(root.DestinationId, { message: 'required' }),
    required(root.TourPackageId, { message: 'required' }),
    required(root.AuthorName, { message: 'required' }),
    required(root.Comment, { message: 'required' }),
    required(root.Rating, { message: 'required' }));
});
