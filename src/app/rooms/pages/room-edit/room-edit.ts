import { numberAttribute } from '@angular/core';
import { Component, inject, input } from '@angular/core';
import { RoomForm } from '../../components/room-form/room-form';
import { RoomService } from '../../services/room.service';
import { Router } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { RoomWriteModel } from '../../models/room-model';

@Component({
  selector: 'app-room-edit',
  imports: [RoomForm],
  templateUrl: './room-edit.html',
  styleUrl: './room-edit.css',
})
export class RoomEdit {
  private roomService = inject(RoomService);
  private router = inject(Router);

  id = input.required({ transform: numberAttribute });

  private id$ = toObservable(this.id);

  room = toSignal(this.id$.pipe(switchMap((id) => this.roomService.getRoomById(id))));

  updateRoom(event: { room: RoomWriteModel; image: File | null }): void {
    this.roomService.updateRoom(this.id(), event.room, event.image).subscribe({
      next: () => {
        void this.router.navigate(['rooms']);
      },
      error: () => {
        alert('Impossible de modifier cette salle');
      },
    });
  }
}
