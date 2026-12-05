import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TourPackageCard } from './tour-package-card';

describe('TourPackageCard', () => {
  let component: TourPackageCard;
  let fixture: ComponentFixture<TourPackageCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TourPackageCard],
    }).compileComponents();

    fixture = TestBed.createComponent(TourPackageCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
