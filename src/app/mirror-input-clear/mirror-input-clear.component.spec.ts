import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MirrorInputClearComponent } from './mirror-input-clear.component';

describe('MirrorInputClearComponent', () => {
  let component: MirrorInputClearComponent;
  let fixture: ComponentFixture<MirrorInputClearComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MirrorInputClearComponent]
    });
    fixture = TestBed.createComponent(MirrorInputClearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
