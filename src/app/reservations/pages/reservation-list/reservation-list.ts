import {Component, inject} from '@angular/core';
import {AsyncPipe, CurrencyPipe, DatePipe} from '@angular/common';

import {FormControl, ReactiveFormsModule} from '@angular/forms';

import {catchError, combineLatest, debounceTime, distinctUntilChanged, map, of, startWith, switchMap} from 'rxjs';

import {MatTableModule} from '@angular/material/table';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
import {MatButtonModule} from '@angular/material/button';

import {ReservationService} from '../../services/reservationService';

@Component({
  selector: 'app-reservation-list',

  imports: [
    AsyncPipe,
    DatePipe,
    CurrencyPipe,
    ReactiveFormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule
  ],

  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css'
})
export class ReservationList {

  private reservationService = inject(ReservationService);

  errorMessage = '';

  dateControl = new FormControl<Date | null>(null);

  referenceControl = new FormControl('', {
    nonNullable: true
  });

  private date$ = this.dateControl.valueChanges.pipe(

    startWith(this.dateControl.value),

    map(date => {

      if (!date) {
        return '';
      }

      const year = date.getFullYear();

      const month = String(
        date.getMonth() + 1
      ).padStart(2, '0');

      const day = String(
        date.getDate()
      ).padStart(2, '0');

      return `${year}-${month}-${day}`;
    }),

    distinctUntilChanged()
  );


  private reference$ = this.referenceControl.valueChanges.pipe(

    startWith(this.referenceControl.value),

    debounceTime(300),

    map(reference => reference.trim()),

    distinctUntilChanged()
  );


  reservations$ = combineLatest([
    this.date$,
    this.reference$
  ]).pipe(

    switchMap(([date, reference]) => {

      this.errorMessage = '';

      if (reference) {

        return this.reservationService
          .getReservationByReference(reference)
          .pipe(

            map(reservation => [reservation]),

            catchError(error => {

              this.errorMessage =
                error.error?.message
                ?? 'Aucune réservation trouvée avec cette référence';

              return of([]);
            })
          );
      }

      if (date) {

        return this.reservationService
          .getReservationByDate(date)
          .pipe(

            catchError(error => {

              this.errorMessage =
                error.error?.message
                ?? 'Aucune réservation trouvée pour cette date';

              return of([]);
            })
          );
      }

      return this.reservationService
        .getALLReservation()
        .pipe(

          catchError(error => {

            this.errorMessage =
              error.error?.message
              ?? 'Impossible de charger les réservations';

            return of([]);
          })
        );
    })
  );

  displayedColumns: string[] = [
    'reference',
    'room',
    'user',
    'startTime',
    'endTime',
    'status',
    'price'
  ];


  resetFilters(): void {

    this.errorMessage = '';

    this.dateControl.setValue(null);

    this.referenceControl.setValue('');
  }
}
