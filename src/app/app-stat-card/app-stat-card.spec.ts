import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppStatCard } from './app-stat-card';

describe('AppStatCard', () => {
  let component: AppStatCard;
  let fixture: ComponentFixture<AppStatCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppStatCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppStatCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
