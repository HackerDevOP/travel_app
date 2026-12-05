import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailedEnquiry } from './detailed-enquiry';

describe('DetailedEnquiry', () => {
  let component: DetailedEnquiry;
  let fixture: ComponentFixture<DetailedEnquiry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailedEnquiry],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailedEnquiry);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
