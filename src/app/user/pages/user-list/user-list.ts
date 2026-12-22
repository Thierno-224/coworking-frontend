import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import {
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  startWith,
  Subject,
  switchMap
} from 'rxjs';

import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { MatTableModule } from '@angular/material/table';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { UserService } from '../../services/userService';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    AsyncPipe,
    MatTableModule,
    ButtonModule,
    RouterLink,
    ReactiveFormsModule,
    InputTextModule
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {

  private userService = inject(UserService);

  displayedColumns: string[] = [
    'firstName',
    'lastName',
    'username',
    'role',
    'actions'
  ];

  searchControl = new FormControl('', {
    nonNullable: true
  });

  private refresh$ = new Subject<void>();

  users$ = combineLatest([

    this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged()
    ),

    this.refresh$.pipe(
      startWith(undefined)
    )

  ]).pipe(

    switchMap(([search]) =>
      this.userService.searchUsers(search)
    )

  );

  deleteUser(id: number): void {

    const confirmed = confirm(
      'Voulez-vous supprimer cet utilisateur ?'
    );

    if (!confirmed) {
      return;
    }

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.refresh$.next();
      }
    });
  }

  makeAdmin(id: number): void {

    const confirmed = confirm(
      'Voulez-vous rendre cet utilisateur administrateur ?'
    );

    if (!confirmed) {
      return;
    }

    this.userService.makeAdmin(id).subscribe({
      next: () => {
        this.refresh$.next();
      }
    });
  }
}
