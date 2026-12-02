import { Component } from '@angular/core';
import { Customer } from '../customer/customer';
import { Partner } from '../partner/partner';

@Component({
  imports: [Customer, Partner],
  selector: 'app-partners-customers',
  styleUrl: './partners-customers.css',
  templateUrl: './partners-customers.html',
})
export class PartnersCustomers {



}
