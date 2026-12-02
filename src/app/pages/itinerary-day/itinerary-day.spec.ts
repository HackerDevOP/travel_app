import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItineraryDay } from './itinerary-day';

describe('ItineraryDay', () => {
  let component: ItineraryDay;
  let fixture: ComponentFixture<ItineraryDay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItineraryDay],
    }).compileComponents();

    fixture = TestBed.createComponent(ItineraryDay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
