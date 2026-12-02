import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PartnersCustomers } from './partners-customers';

describe('PartnersCustomers', () => {
  let component: PartnersCustomers;
  let fixture: ComponentFixture<PartnersCustomers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartnersCustomers],
    }).compileComponents();

    fixture = TestBed.createComponent(PartnersCustomers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
