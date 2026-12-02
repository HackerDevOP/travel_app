import { email, required, schema } from '@angular/forms/signals';

export interface IPartnerRes {
  Status: boolean;
  Message: string;
  Result: PResult[];
}

export interface PResult {
  Id: number;
  CompanyName: string;
  ContactName: string;
  Email: string;
  IsActive: boolean;
  CreatedAt: string;
  TourPackages: TourPackage[];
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
  Partner: Partner;
  Reviews: any[];
}

export interface Partner {
  Id: number;
  CompanyName: string;
  ContactName: string;
  Email: string;
  PasswordHash: string;
  IsActive: boolean;
  CreatedAt: string;
  TourPackages: any[];
}

export interface IPartnerReq {
  Id: number;
  CompanyName: string;
  ContactName: string;
  Email: string;
  PasswordHash: string;
  IsActive: boolean;
}

export const initPartner: IPartnerReq = {
  Id: 0,
  CompanyName: '',
  ContactName: '',
  Email: '',
  PasswordHash: '',
  IsActive: false,
};

export const schemaPartner = schema<IPartnerReq>((root) => {
  (required(root.CompanyName, { message: 'required' }),
    required(root.ContactName, { message: 'required' }),
    required(root.Email, { message: 'required' }),
    email(root.Email, { message: 'please provide valid mail id.' }));
});
