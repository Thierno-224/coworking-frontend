import { Component, inject } from '@angular/core';
import { RoomService } from '../../services/room.service';

import { Router } from '@angular/router';
import { RoomForm } from '../../components/room-form/room-form';
import { RoomWriteModel } from '../../models/room-model';

@Component({
  selector: 'app-room-create',
  imports: [RoomForm],
  templateUrl: './room-create.html',
  styleUrl: './room-create.css',
  standalone: true,
})
export class RoomCreate {
  private roomService = inject(RoomService);
  private router = inject(Router);

  roomCreate(event: { room: RoomWriteModel; image: File | null }): void {
    if (!event.image) {
      alert("L'image est obligatoire");
      return;
    }

    this.roomService.createRoom(event.room, event.image).subscribe({
      next: () => {
        void this.router.navigate(['rooms']);
      },
      error: () => {
        alert('Impossible de créer une salle');
      },
    });
  }
}
