import {Component, inject} from '@angular/core';
import {ReservationService} from '../../services/reservationService';
import {AsyncPipe, CurrencyPipe, DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {urlBaseImage} from '../../../../environment/environment.dev';

@Component({
  selector: 'app-my-reservations',
  imports: [
    AsyncPipe,
    DatePipe,
    CurrencyPipe,
    RouterLink
  ],
  templateUrl: './my-reservations.html',
  styleUrl: './my-reservations.css',
})
export class MyReservations {

  private reservationService = inject(ReservationService);

  myReservations$ = this.reservationService.getMyReservation();

  imageUrl = urlBaseImage.imageUrl;

}
