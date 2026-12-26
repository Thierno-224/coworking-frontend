import { numberAttribute } from '@angular/core';
import { Component, inject, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { UserForm } from '../../component/user-form/user-form';
import { UserService } from '../../services/userService';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { UpdateUserRequest } from '../../models/user-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CardModule, InputTextModule, ButtonModule, UserForm],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.css',
})
export class UserEdit {
  private userService = inject(UserService);
  private router = inject(Router);

  id = input.required({ transform: numberAttribute });
  private id$ = toObservable(this.id);

  user = toSignal(this.id$.pipe(switchMap((id) => this.userService.getUserById(id))));

  protected updateUser($event: UpdateUserRequest) {
    this.userService.updateUser(this.id(), $event).subscribe({
      next: () => void this.router.navigate(['user']),
    });
  }
}
