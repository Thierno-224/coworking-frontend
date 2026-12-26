import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input, numberAttribute, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, finalize, map, of, startWith, switchMap } from 'rxjs';
import { RoomService } from '../../../rooms/services/room.service';
import { AvailableSlot } from '../../models/available-slot';
import { ReservationService } from '../../services/reservationService';

function minutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

@Component({
  selector: 'app-reservation-create',
  imports: [CurrencyPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './reservation-create.html',
  styleUrl: './reservation-create.css',
})
export class ReservationCreate {
  private readonly reservations = inject(ReservationService);
  private readonly rooms = inject(RoomService);
  private readonly router = inject(Router);
  readonly id = input.required({ transform: numberAttribute });
  readonly today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(
    new Date(),
  );
  readonly date = signal(this.today);
  readonly start = signal('');
  readonly end = signal('');
  readonly selected = signal<AvailableSlot | null>(null);
  readonly saving = signal(false);
  readonly error = signal('');
  private readonly refresh = signal(0);

  readonly room = toSignal(
    toObservable(this.id).pipe(
      switchMap((id) => this.rooms.getRoomById(id).pipe(catchError(() => of(null)))),
    ),
  );

  private readonly query = computed(() => ({
    id: this.id(),
    date: this.date(),
    refresh: this.refresh(),
  }));
  readonly availability = toSignal(
    toObservable(this.query).pipe(
      switchMap(({ id, date }) => {
        if (!date || date < this.today)
          return of({ slots: [] as AvailableSlot[], error: 'Choisissez une date à venir.' });
        return this.reservations.getAvailableSlots(id, date).pipe(
          map((slots) => ({ slots, error: '' })),
          startWith(null),
          catchError(() =>
            of({ slots: [] as AvailableSlot[], error: 'Impossible de charger les créneaux.' }),
          ),
        );
      }),
    ),
  );

  readonly duration = computed(() => minutes(this.end()) - minutes(this.start()));
  readonly total = computed(() => ((this.room()?.pricePerHour ?? 0) * this.duration()) / 60);
  readonly valid = computed(() => {
    const slot = this.selected();
    return (
      !!this.room()?.available &&
      !!slot &&
      !!this.availability()?.slots.includes(slot) &&
      this.duration() >= 60 &&
      this.start() >= slot.startTime.slice(11, 16) &&
      this.end() <= slot.endTime.slice(11, 16) &&
      this.date() === slot.startTime.slice(0, 10)
    );
  });

  changeDate(value: string): void {
    this.date.set(value);
    this.selected.set(null);
    this.error.set('');
  }

  selectSlot(slot: AvailableSlot): void {
    this.selected.set(slot);
    this.error.set('');
    const start = slot.startTime.slice(11, 16);
    this.start.set(start);
    this.end.set(String(Number(start.slice(0, 2)) + 1).padStart(2, '0') + start.slice(2));
  }

  book(): void {
    if (!this.valid() || this.saving()) return;
    this.saving.set(true);
    this.reservations
      .bookRoom({
        roomId: this.id(),
        startTime: this.date() + 'T' + this.start() + ':00',
        endTime: this.date() + 'T' + this.end() + ':00',
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => void this.router.navigate(['/my-reservations']),
        error: (error) => {
          this.error.set(error.error?.message ?? 'Réservation impossible. Veuillez réessayer.');
          this.selected.set(null);
          this.refresh.update((n) => n + 1);
        },
      });
  }
}
