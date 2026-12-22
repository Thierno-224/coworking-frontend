import {Component, inject} from '@angular/core';
import {UserService} from '../../services/userService';
import {AsyncPipe} from '@angular/common';
import {CardModule} from 'primeng/card';
import {RouterLink} from '@angular/router';
import {ButtonModule} from 'primeng/button';

@Component({
  selector: 'app-user-profile',
  imports: [
    AsyncPipe,
    CardModule,
    RouterLink,
    ButtonModule
  ],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  private userService = inject(UserService);

  user$ = this.userService.getMyProfile();

}
