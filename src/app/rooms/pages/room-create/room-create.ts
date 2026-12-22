import {booleanAttribute, Component, inject, input, Input, numberAttribute} from '@angular/core';
import {RoomService} from '../../services/room.service';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {RoomForm} from '../../components/room-form/room-form';
import {RoomWriteModel} from '../../models/room-model';
import {toSignal} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-room-create',
  imports: [ReactiveFormsModule, RoomForm],
  templateUrl: './room-create.html',
  styleUrl: './room-create.css',
  standalone : true
})
export class RoomCreate {

  private roomService = inject(RoomService);
  private router = inject(Router);

  roomCreate(event: {
    room: RoomWriteModel; image: File | null;
  }): void {

    if (!event.image) {
      alert("L'image est obligatoire");
      return;
    }

    this.roomService
      .createRoom(event.room, event.image)
      .subscribe({
        next: () => {
          void this.router.navigate(["rooms"]);
        },
        error: () => {
          alert("Impossible de créer une salle");
        }
      });
  }
}
