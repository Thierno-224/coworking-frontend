import { testProviders } from '../../../../testing/providers';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomDetails } from './room-details';

describe('RoomDetails', () => {
  let component: RoomDetails;
  let fixture: ComponentFixture<RoomDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: testProviders,
      imports: [RoomDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(RoomDetails);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', 1);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
