import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { RoomService } from '../../services/room.service';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../../auth/services/auth-service';
import {urlBaseImage} from '../../../../environment/environment.dev';
import {ButtonDirective, ButtonModule} from 'primeng/button';
import {TagModule} from 'primeng/tag';

@Component({
  selector: 'app-room-details',
  imports: [
    RouterLink,
    ButtonModule,
    TagModule
  ],
  templateUrl: './room-details.html',
  standalone: true,
  styleUrl: './room-details.css'
})
export class RoomDetails {
  private roomService = inject(RoomService);
  private router = inject(Router);
  private auth = inject(AuthService);
  protected imageUrl = urlBaseImage.imageUrl;


  id = input.required<number>();
  private id$ = toObservable(this.id);

  isAdmin = this.auth.isAdmin;

  roomState = toSignal(
    this.id$.pipe(
      switchMap(id =>
      this.roomService.getRoomById(id).pipe(
        map(room => ({status : 'success', room} as const)),
        catchError(() =>
          of({status : 'error', message : 'Impossible de charger cette salle'} as const))
      ))
    )
  );

  deleteRoom(): void {

    const confirmed : boolean = confirm("Etes-vous sur de vouloir supprimer cette salle ?");

    if (!confirmed) {
      return;
    }

    this.roomService.deleteRoom(this.id()).subscribe({
      next: () => {
        void this.router.navigate(['rooms'])
      },
      error: () => {
        alert("Impossible de supprimer la salle")
      }
    })
  }
}
