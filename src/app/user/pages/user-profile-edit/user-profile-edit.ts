import {Component, inject} from '@angular/core';
import {UserForm} from '../../component/user-form/user-form';
import {UserService} from '../../services/userService';
import {toSignal} from '@angular/core/rxjs-interop';
import {UpdateUserRequest} from '../../models/user-model';
import {Router} from '@angular/router';

@Component({
  selector: 'app-user-profile-edit',
  imports: [UserForm],
  templateUrl: './user-profile-edit.html',
  styleUrl: './user-profile-edit.css',
})
export class UserProfileEdit {

  private userService = inject(UserService);
  private router = inject(Router);

  user = toSignal(this.userService.getMyProfile());

  protected userUpdate(event: UpdateUserRequest) : void {
    this.userService.updateMyProfile(event).subscribe({
      next: () => void this.router.navigate(['user/me'])
    })
  }
}
