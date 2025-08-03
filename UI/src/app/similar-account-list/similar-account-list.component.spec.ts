import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimilarAccountListComponent } from './similar-account-list.component';

describe('SimilarAccountListComponent', () => {
  let component: SimilarAccountListComponent;
  let fixture: ComponentFixture<SimilarAccountListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SimilarAccountListComponent]
    });
    fixture = TestBed.createComponent(SimilarAccountListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
