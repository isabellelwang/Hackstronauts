
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyBlockComponent } from './myblock.component';

describe('MyBlockComponent', () => {
  let component: MyBlockComponent;
  let fixture: ComponentFixture<MyBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyBlockComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MyBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
