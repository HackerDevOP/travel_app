import { Component, input } from '@angular/core';
import { Result } from '../../models/FaqModel';

@Component({
  imports: [],
  selector: 'app-faq-accordion',
  styleUrl: './faq-accordion.css',
  templateUrl: './faq-accordion.html',
})
export class FaqAccordion {
  faqs = input<Result[]>();
}
