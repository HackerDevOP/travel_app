import { required, schema } from '@angular/forms/signals';

export interface IDestinationRes {
  Status: boolean;
  Message: string;
  Result: Result[];
}

export interface Result {
  Id: number;
  Name: string;
  Slug: string;
  HeroTitle: string;
  HeroSubtitle: string;
  HeroMediaUrl: string;
  HeroMediaType: string;
  ShowFilters: boolean;
  ShowReviews: boolean;
  ShowFaqs: boolean;
  ShowEnquiryForm: boolean;
  IsPublished: boolean;
  CreatedAt: string;
  UpdatedAt: string;
  Enquiries: Enquiry[];
  Faqs: Faq[];
  Reviews: Review[];
  TourPackages: TourPackage[];
}

export interface Enquiry {
  Id: number;
  DestinationId: number;
  TourPackageId: number;
  FullName: string;
  Email: string;
  Phone: string;
  TravelDate: string;
  TravelersCount: number;
  Notes: string;
  Status: string;
  CreatedAt: string;
  Destination: any;
  TourPackage: any;
}

export interface Faq {
  Id: number;
  DestinationId: number;
  Question: string;
  Answer: string;
  SortOrder: number;
  Destination: any;
}

export interface Review {
  Id: number;
  DestinationId: number;
  TourPackageId: number;
  AuthorName: string;
  Rating: number;
  Comment: string;
  IsApproved: boolean;
  CreatedAt: string;
  Destination: any;
  TourPackage: any;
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

export interface IDestinationReq {
  Id: number;
  Name: string;
  HeroTitle: string;
  HeroSubtitle: string;
  HeroMediaUrl: string;
  HeroMediaType: string;
  ShowFilters: boolean;
  ShowReviews: boolean;
  ShowFaqs: boolean;
  ShowEnquiryForm: boolean;
  IsPublished: boolean;
}

export const initDestination: IDestinationReq = {
  Id: 0,
  Name: '',
  HeroTitle: '',
  HeroSubtitle: '',
  HeroMediaUrl: '',
  HeroMediaType: '',
  ShowFilters: false,
  ShowReviews: false,
  ShowFaqs: false,
  ShowEnquiryForm: false,
  IsPublished: false,
};

export const schemaDestination = schema<IDestinationReq>((root) => {
  (required(root.Name, { message: 'required' }),
    required(root.HeroTitle, { message: 'required' }),
    required(root.HeroMediaUrl, { message: 'required' }),
    required(root.HeroMediaType, { message: 'required' }));
});
