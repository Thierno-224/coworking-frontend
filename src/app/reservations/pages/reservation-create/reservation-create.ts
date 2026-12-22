import {Component, inject, input, signal} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatSnackBar} from '@angular/material/snack-bar';
import {AsyncPipe} from '@angular/common';
import {toObservable} from '@angular/core/rxjs-interop';

import {combineLatest, distinctUntilChanged, filter, map, shareReplay, switchMap, tap} from 'rxjs';

import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
import {MatTimepickerModule} from '@angular/material/timepicker';
import {MatButtonModule} from '@angular/material/button';

import {ReservationService} from '../../services/reservationService';
import {AvailableSlot} from '../../models/available-slot';


@Component({
  selector: 'app-reservation-create',

  imports: [
    ReactiveFormsModule,
    AsyncPipe,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTimepickerModule,
    MatButtonModule
  ],

  templateUrl: './reservation-create.html',
  styleUrl: './reservation-create.css'
})
export class ReservationCreate {

  private reservationService = inject(ReservationService);
  private fb = inject(FormBuilder);
  private snackbar = inject(MatSnackBar);

  id = input.required<number>();

  selectedSlot = signal<AvailableSlot | null>(null);

  private id$ = toObservable(this.id);

  errorMessage = '';
  successMessage= '';




  dateForm = this.fb.group(
    {
      date: [null as Date | null, Validators.required],
      startTime: [null as Date | null, Validators.required],
      endTime: [null as Date | null, Validators.required]
    }
  );


  private date$ = this.dateForm.controls.date.valueChanges.pipe(

    filter((date): date is Date => date !== null),
    tap( () => this.selectedSlot.set(null)),

    map(date => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');

      return `${year}-${month}-${day}`;
    }),

    distinctUntilChanged()
  );


  slots$ = combineLatest([
    this.id$,
    this.date$
  ]).pipe(

    switchMap(([roomId, date]) =>
      this.reservationService.getAvailableSlots(roomId, date)
    ),

    shareReplay(1)
  );


  minDate = new Date();

  dateFilter = (date: Date | null): boolean => {

    if (!date) {
      return false;
    }

    const day = date.getDay();

    return day !== 0 && day !== 6;
  };

  protected selectSlot(slot: AvailableSlot): void {
    this.selectedSlot.set(slot);

    this.dateForm.patchValue({
      startTime: null,
      endTime: null
    });
  }

  protected onSubmit() {
    const formValue = this.dateForm.getRawValue();

    const startDateTime = this.combineDateAndTime(
      formValue.date!,
      formValue.startTime!
    );

    const endDateTime = this.combineDateAndTime(
      formValue.date!,
      formValue.endTime!
    );

    const start = this.formatDateTime(startDateTime);
    const end = this.formatDateTime(endDateTime);


    this.reservationService.bookRoom({
      roomId: this.id(),
      startTime: start,
      endTime: end
    }).subscribe({
      next: () => {
        this.snackbar.open('Réservation effectuée avec succès', 'Fermé', {
          duration: 3000
        });
      },
      error: (error) => {

        if (error.error.message) {
          this.errorMessage = error.error.message;
        } else if (error.error.startTime) {
          this.errorMessage = error.error.startTime;
        } else if (error.error.endTime) {
          this.errorMessage = error.error.endTime;
        } else {
          this.errorMessage = 'Une erreur est survenue';
        }
      }
    });
  }

  private formatDateTime(date: Date): string {
    return  date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0') + 'T' +
      String(date.getHours()).padStart(2, '0') + ':' +
      String(date.getMinutes()).padStart(2, '0') + ':' +
      String(date.getSeconds()).padStart(2, '0');
  }

  private combineDateAndTime(date: Date, time: Date): Date {
    const dateTime = new Date(date);
    dateTime.setHours(
      time.getHours(),
      time.getMinutes(),
      0,
      0
    );
    return dateTime;
  }

}
