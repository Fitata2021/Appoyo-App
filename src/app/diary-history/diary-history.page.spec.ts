import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiaryHistoryPage } from './diary-history.page';

describe('DiaryHistoryPage', () => {
  let component: DiaryHistoryPage;
  let fixture: ComponentFixture<DiaryHistoryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaryHistoryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
