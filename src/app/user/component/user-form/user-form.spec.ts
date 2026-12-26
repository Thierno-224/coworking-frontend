import { testProviders } from '../../../../testing/providers';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserForm } from './user-form';

describe('UserForm', () => {
  let component: UserForm;
  let fixture: ComponentFixture<UserForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: testProviders,
      imports: [UserForm],
    }).compileComponents();

    fixture = TestBed.createComponent(UserForm);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('initialUser', {
      firstName: 'Sam',
      lastName: 'Test',
      username: 'sam@example.test',
    });
    fixture.detectChanges();
  });

  it('préremplit le profil et refuse une adresse invalide', () => {
    expect(component.updateUserForm.controls.firstName.value).toBe('Sam');
    component.updateUserForm.controls.username.setValue('invalide');
    expect(component.updateUserForm.invalid).toBeTrue();
  });
});
