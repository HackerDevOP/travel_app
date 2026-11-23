import { required, schema } from '@angular/forms/signals';

export interface IItineraryRes {
  Status: boolean;
  Message: string;
  Result: Result[];
}

export interface Result {
  Id: number;
  TourPackageId: number;
  DayNumber: number;
  Title: string;
  Description: string;
  MediaUrl?: string;
  MealsIncluded: string;
  TourPackage: TourPackage;
}

export interface TourPackage {
  Id: number;
  DestinationId: number;
  PartnerId: number;
  Title: string;
  Slug: string;
  Summary: string;
  Price: number;
  Currency: string;
  DurationDays: number;
  Category: string;
  CoverImageUrl: string;
  Highlights: string[];
  IsFeatured: boolean;
  IsPublished: boolean;
  CreatedAt: string;
  Destination: any;
  Enquiries: any[];
  ItineraryDays: any[];
  Partner: any;
  Reviews: any[];
}

export interface IItineraryReq {
  Id: number;
  TourPackageId: number;
  DayNumber: number;
  Title: string;
  Description: string;
  MediaUrl: string;
  MealsIncluded: string;
}

export const initItinerary: IItineraryReq = {
  Id: 0,
  TourPackageId: 0,
  DayNumber: 0,
  Title: '',
  Description: '',
  MediaUrl: '',
  MealsIncluded: '',
};

export const schemaItinerary = schema<IItineraryReq>((root) => {
  (required(root.TourPackageId, { message: 'required' }),
    required(root.Title, { message: 'required' }),
    required(root.Description, { message: 'required' }));
});
