import { email, minLength, required, schema } from '@angular/forms/signals';

export interface IUserRes {
  Status: boolean;
  Message: string;
  Result: Result[];
}

export interface Result {
  Id: number
  FullName: string
  Email: string
  Role: string
  IsActive: boolean
  CreatedAt: string
  Enquiries: Enquiry[]
}

export interface Enquiry {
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
}

export interface IUserCreate {
  Id: number;
  FullName: string;
  Email: string;
  PasswordHash: string;
  IsActive: boolean;
}

export interface IUserUpdate extends Omit<IUserCreate, 'PasswordHash'>{
  Role: string;
}

export const initUserUpdate: IUserUpdate = {
  Role: '',
  Id: 0,
  FullName: '',
  Email: '',
  IsActive: false
};

export const initUser: IUserCreate = {
  Id: 0,
  FullName: '',
  Email: '',
  PasswordHash: '',
  IsActive: false,
};

export const schemaUser = schema<IUserCreate>((root) => {
  (required(root.FullName, { message: 'required' }),
    required(root.Email, { message: 'required' }),
    email(root.Email, { message: 'please enter valid email.' }),
    minLength(root.PasswordHash,6, { message: 'minimum 6 characters required' }),
    required(root.PasswordHash, { message: 'required' }));
});
