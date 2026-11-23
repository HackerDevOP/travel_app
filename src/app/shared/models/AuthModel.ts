import { required, schema } from '@angular/forms/signals';

export interface IAuthRes {
  Status: boolean;
  Message: string;
  Result: string;
}

export interface IAuthReq {
  Email: string;
  PasswordHash: string;
}

export const initAuth: IAuthReq = {
  Email: 'jane@wilde.com',
  PasswordHash: '123456',
};

export const authSchema = schema<IAuthReq>((root) => {
  (required(root.Email, { message: 'required' }),
    required(root.PasswordHash, { message: 'required' }));
});
