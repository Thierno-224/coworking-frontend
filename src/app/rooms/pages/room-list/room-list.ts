import {Component, inject} from '@angular/core';
import {RoomService} from '../../services/room.service';
import {Observable} from 'rxjs';
import {RoomModel} from '../../models/room-model';
import {AsyncPipe} from '@angular/common';
import {RoomCard} from '../../components/room-card/room-card';
import {Router} from '@angular/router';

@Component({
  selector: 'app-room-list',
  imports: [
    AsyncPipe,
    RoomCard,
  ],
  templateUrl: './room-list.html',
  styleUrl: './room-list.css',
  standalone: true
})
export class RoomList {
  private roomService : RoomService = inject(RoomService);
  rooms$ : Observable<RoomModel[]> = this.roomService.getAllRoom();

  private router : Router = inject(Router);
   onRoomSelected(room: RoomModel) {
    void this.router.navigate(["/rooms", room.id]);
  }
}
