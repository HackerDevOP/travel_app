import { Component, input } from '@angular/core';
import { Result } from '../../models/EnquiryModel';
import { CurrencyPipe } from '@angular/common';
import { EmptyState } from '../empty-state/empty-state';

@Component({
  imports: [CurrencyPipe, EmptyState],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  enquiries = input<Result[]>();
}
