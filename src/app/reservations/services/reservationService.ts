import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReservationRequest } from '../models/reservation-request';
import { Observable } from 'rxjs';
import { ReservationResponse } from '../models/reservation-response';
import { environment } from '../../../environment/environment.dev';
import { AvailableSlot } from '../models/available-slot';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  bookRoom(request: ReservationRequest): Observable<ReservationResponse> {
    return this.http.post<ReservationResponse>(`${this.apiUrl}/reservation`, request);
  }

  getAvailableSlots(roomId: number, date: string): Observable<AvailableSlot[]> {
    return this.http.get<AvailableSlot[]>(`${this.apiUrl}/reservation/availability/${roomId}`, {
      params: { date },
    });
  }

  getMyReservation(): Observable<ReservationResponse[]> {
    return this.http.get<ReservationResponse[]>(`${this.apiUrl}/reservation/me`);
  }

  getALLReservation(): Observable<ReservationResponse[]> {
    return this.http.get<ReservationResponse[]>(`${this.apiUrl}/admin/reservation`);
  }

  getReservationByDate(date: string): Observable<ReservationResponse[]> {
    return this.http.get<ReservationResponse[]>(`${this.apiUrl}/admin/reservation/by-date`, {
      params: { date },
    });
  }

  getReservationByReference(reference: string): Observable<ReservationResponse> {
    return this.http.get<ReservationResponse>(
      `${this.apiUrl}/admin/reservation/reference/${encodeURIComponent(reference)}`,
    );
  }
}
