import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppRecentListComponent } from './app-recent-list';

describe('AppRecentListComponent', () => {
  let component: AppRecentListComponent;
  let fixture: ComponentFixture<AppRecentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppRecentListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppRecentListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
