import { testProviders } from '../../../../testing/providers';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomCard } from './room-card';

describe('RoomCard', () => {
  let component: RoomCard;
  let fixture: ComponentFixture<RoomCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: testProviders,
      imports: [RoomCard],
    }).compileComponents();

    fixture = TestBed.createComponent(RoomCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('room', {
      id: 1,
      name: 'Atlas',
      available: true,
      description: 'Réunion',
      image: 'atlas.jpg',
      pricePerHour: 15,
    });
    fixture.detectChanges();
  });

  it('distingue la consultation et la réservation de la salle', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button');
    expect(buttons.length).toBe(2);
    fixture.componentRef.setInput('room', { ...component.room(), available: false });
    fixture.detectChanges();
    expect(buttons[0].disabled).toBeFalse();
    expect(buttons[1].disabled).toBeTrue();
  });
});
