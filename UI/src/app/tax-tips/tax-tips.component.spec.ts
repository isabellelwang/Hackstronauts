import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxTipsComponent } from './tax-tips.component';

describe('TaxTipsComponent', () => {
  let component: TaxTipsComponent;
  let fixture: ComponentFixture<TaxTipsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TaxTipsComponent]
    });
    fixture = TestBed.createComponent(TaxTipsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
