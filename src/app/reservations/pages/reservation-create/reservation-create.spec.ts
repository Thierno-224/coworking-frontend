import { testProviders } from '../../../../testing/providers';
import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { ReservationCreate } from './reservation-create';

describe('Réservation', () => {
  it('calcule le tarif et empêche de réserver hors du créneau choisi', () => {
    TestBed.configureTestingModule({ providers: testProviders, imports: [ReservationCreate] });
    const fixture = TestBed.createComponent(ReservationCreate);
    fixture.componentRef.setInput('id', '3');
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    const day = component.today;
    const slot = { startTime: day + 'T09:00:00', endTime: day + 'T11:00:00' };
    http
      .expectOne('/api/room/3')
      .flush({ id: 3, name: 'Atlas', available: true, pricePerHour: 15 });
    http.expectOne('/api/reservation/availability/3?date=' + day).flush([slot]);
    component.selectSlot(slot);
    component.end.set('10:30');
    expect(component.valid()).toBeTrue();
    expect(component.total()).toBe(22.5);
    component.end.set('09:30');
    expect(component.valid()).toBeFalse();
    component.end.set('11:30');
    expect(component.valid()).toBeFalse();
    component.book();
    http.verify();
  });
});
