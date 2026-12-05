import { Component, input } from '@angular/core';
import { Result } from '../../models/EnquiryModel';
import { CurrencyPipe } from '@angular/common';
import { EmptyState } from '../empty-state/empty-state';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CurrencyPipe, EmptyState, RouterLink],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  enquiries = input<Result[]>();
}
