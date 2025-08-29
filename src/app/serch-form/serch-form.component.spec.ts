import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerchFormComponent } from './serch-form.component';

describe('SerchFormComponent', () => {
  let component: SerchFormComponent;
  let fixture: ComponentFixture<SerchFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerchFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SerchFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
