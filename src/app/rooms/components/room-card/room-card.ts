import {Component, input, InputSignal, output} from '@angular/core';
import {RoomModel} from '../../models/room-model';
import {urlBaseImage} from '../../../../environment/environment.dev';
import {CardModule} from 'primeng/card';
import {ButtonModule} from 'primeng/button';
import {TagModule} from 'primeng/tag';

@Component({
  selector: 'app-room-card',
  imports: [CardModule, ButtonModule, TagModule],
  templateUrl: './room-card.html',
  styleUrl: './room-card.css',
  standalone: true
})
export class RoomCard {

  protected imageUrl = urlBaseImage.imageUrl;
  room : InputSignal<RoomModel> = input.required<RoomModel>();
  roomSelected = output<RoomModel>();

  selectRoom() : void {
    this.roomSelected.emit(this.room());
  }
}
