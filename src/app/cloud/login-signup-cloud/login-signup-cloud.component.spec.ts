import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginSignupCloudComponent } from './login-signup-cloud.component';

describe('LoginSignupCloudComponent', () => {
  let component: LoginSignupCloudComponent;
  let fixture: ComponentFixture<LoginSignupCloudComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoginSignupCloudComponent]
    });
    fixture = TestBed.createComponent(LoginSignupCloudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
