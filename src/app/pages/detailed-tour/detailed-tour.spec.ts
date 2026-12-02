import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailedTour } from './detailed-tour';

describe('DetailedTour', () => {
  let component: DetailedTour;
  let fixture: ComponentFixture<DetailedTour>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailedTour],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailedTour);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
