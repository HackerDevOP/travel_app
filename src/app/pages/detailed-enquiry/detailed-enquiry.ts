import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { EnquiryService } from '../../core/services/Enquiry/enquiry-service';

@Component({
  imports: [DatePipe, RouterLink, CurrencyPipe],
  selector: 'app-detailed-enquiry',
  styleUrl: './detailed-enquiry.css',
  templateUrl: './detailed-enquiry.html',
})
export class DetailedEnquiry {
  private readonly activatedRoute = inject(ActivatedRoute);
  protected readonly enquiryService = inject(EnquiryService);

  readonly id = toSignal(
    this.activatedRoute.paramMap.pipe(map((params) => Number(params.get('id')))),
    {
      initialValue: 0,
    },
  );
  readonly enquiry = computed(() => {
    const enq =  this.enquiryService.loadEnquiry().find((item) => item.Id === this.id())
    console.log(enq)
    return enq;
  });
}
