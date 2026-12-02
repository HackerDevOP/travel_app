import { email, minLength, required, schema } from '@angular/forms/signals';

export interface IEnquiryRes {
  Status: boolean;
  Message: string;
  Result: Result[];
}

export interface Result {
  Id: number
  UserId: number
  DestinationId: number
  TourPackageId: number
  FullName: string
  Email: string
  Phone: string
  TravelDate: string
  TravelersCount: number
  Notes: string
  Status: string
  CreatedAt: string
  Destination: Destination
  TourPackage: TourPackage
  User: any
}

export interface Destination {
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
  Enquiries: any[];
  Faqs: any[];
  Reviews: any[];
  TourPackages: any[];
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

export interface IEnquiryCreate {
  Id: number
  UserId: number
  DestinationId: number
  TourPackageId: number
  FullName: string
  Email: string
  Phone: string
  TravelDate: string
  TravelersCount: number
  Notes: string
}

export interface IEnquiryUpdate extends IEnquiryCreate {
  Status: string;
}

export const initEnquiry: IEnquiryUpdate = {
  Status: 'new',
  Id: 0,
  DestinationId: 0,
  TourPackageId: 0,
  FullName: '',
  Email: '',
  Phone: '',
  TravelDate: '',
  TravelersCount: 0,
  Notes: '',
  UserId: 0
};

export const schemaEnquiry = schema<IEnquiryUpdate>((root) => {
  (required(root.FullName, { message: 'required' }),
    required(root.Email, { message: 'required' }),
    required(root.Phone, { message: 'required' }),
    minLength(root.Phone,10, { message: 'minimum 10 digit required' }),
    email(root.Email,{ message: 'valid e-mail required' }),
    required(root.Status, { message: 'required' }));
});
