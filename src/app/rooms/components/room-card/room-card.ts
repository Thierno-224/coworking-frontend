import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoomModel } from '../../models/room-model';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-room-card',
  imports: [CardModule, ButtonModule, TagModule, RouterLink],
  templateUrl: './room-card.html',
  styleUrl: './room-card.css',
})
export class RoomCard {
  readonly room = input.required<RoomModel>();
}
