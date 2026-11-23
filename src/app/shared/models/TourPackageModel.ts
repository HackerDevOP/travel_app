import { required, schema } from '@angular/forms/signals';

export interface ITourPackageRes {
  Status: boolean;
  Message: string;
  Result: Result[];
}

export interface Result {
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
  Destination: Destination;
  Partner: Partner;
  ItineraryDays: ItineraryDay[];
  Reviews: Review[];
}

export interface Destination {
  Id: number;
  Name: string;
  Slug: string;
  HeroTitle: string;
  HeroMediaUrl: string;
}

export interface Partner {
  Id: number;
  CompanyName: string;
}

export interface ItineraryDay {
  Id: number;
  DayNumber: number;
  Title: string;
  Description: string;
  MediaUrl?: string;
  MealsIncluded: string;
}

export interface Review {
  Id: number;
  AuthorName: string;
  Rating: number;
  Comment: string;
  CreatedAt: string;
}

export interface ITourPackageReq {
  Id: number;
  DestinationId: number;
  PartnerId: number;
  Title: string;
  Summary: string;
  Price: number;
  Currency: string;
  DurationDays: number;
  Category: string;
  CoverImageUrl: string;
  Highlights: string[];
  IsFeatured: boolean;
  IsPublished: boolean;
}

export const initTourPackage: ITourPackageReq = {
  Id: 0,
  DestinationId: 0,
  PartnerId: 0,
  Title: '',
  Summary: '',
  Price: 0,
  Currency: '',
  DurationDays: 0,
  Category: '',
  CoverImageUrl: '',
  Highlights: [],
  IsFeatured: false,
  IsPublished: false,
};

export const schemaTourPackage = schema<ITourPackageReq>((root) => {
  (required(root.DestinationId, { message: 'required' }),
    required(root.PartnerId, { message: 'required' }),
    required(root.Title, { message: 'required' }),
    required(root.Currency, { message: 'required' }),
    required(root.Category, { message: 'required' }),
    required(root.CoverImageUrl, { message: 'required' }),
    required(root.Highlights, { message: 'required' }));
});
