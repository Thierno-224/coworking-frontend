import { Component, effect, inject, input, output } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { Card } from 'primeng/card';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { RouterLink } from '@angular/router';
import { UpdateUserRequest } from '../../models/user-model';

@Component({
  selector: 'app-user-form',
  imports: [ButtonDirective, Card, FormsModule, InputText, ReactiveFormsModule, RouterLink],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  private fb = inject(FormBuilder);

  initialUser = input.required<UpdateUserRequest>();
  cancelUrl = input('/user');
  userFormValue = output<UpdateUserRequest>();

  updateUserForm = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', [Validators.required, Validators.email]],
  });

  constructor() {
    effect(() => {
      const user = this.initialUser();
      if (!user) {
        return;
      }
      this.updateUserForm.patchValue({
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
      });
    });
  }
  onSubmit(): void {
    if (this.updateUserForm.invalid) {
      this.updateUserForm.markAllAsTouched();
      return;
    }
    this.userFormValue.emit(this.updateUserForm.getRawValue());
  }
}
