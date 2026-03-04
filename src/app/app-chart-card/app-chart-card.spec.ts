import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppChartCard } from './app-chart-card';

describe('AppChartCard', () => {
  let component: AppChartCard;
  let fixture: ComponentFixture<AppChartCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppChartCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppChartCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
