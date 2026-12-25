import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { catchError, of } from 'rxjs';
import { RoomService } from '../../services/room.service';
import { RoomCard } from '../../components/room-card/room-card';

@Component({
  selector: 'app-room-list',
  imports: [AsyncPipe, RoomCard],
  templateUrl: './room-list.html',
  styleUrl: './room-list.css',
})
export class RoomList {
  protected failed = false;
  protected readonly rooms$ = inject(RoomService)
    .getAllRoom()
    .pipe(
      catchError(() => {
        this.failed = true;
        return of([]);
      }),
    );
}
