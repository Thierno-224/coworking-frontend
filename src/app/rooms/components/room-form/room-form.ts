import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RoomModel, RoomWriteModel } from '../../models/room-model';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

@Component({
  selector: 'app-room-form',
  imports: [
    ReactiveFormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    TextareaModule,
    InputNumberModule,
    ToggleSwitchModule,
  ],
  templateUrl: './room-form.html',
  styleUrl: './room-form.css',
})
export class RoomForm {
  formValue = output<{
    room: RoomWriteModel;
    image: File | null;
  }>();

  private formBuilder = inject(FormBuilder);

  initialRoom = input<RoomModel>();

  selectedImage: File | null = null;

  roomForm: FormGroup = this.formBuilder.group({
    name: ['', [Validators.required]],
    description: ['', Validators.required],
    pricePerMinutes: [null, [Validators.min(0.1), Validators.required]],
    available: [true],
  });
  constructor() {
    effect(() => {
      const room = this.initialRoom();
      if (!room) {
        return;
      }
      this.roomForm.patchValue({
        name: room.name,
        description: room.description,
        pricePerMinutes: Number((room.pricePerHour / 60).toFixed(2)),
        available: room.available,
      });
    });
  }

  onFormValue(): void {
    if (this.roomForm.invalid) {
      this.roomForm.markAllAsTouched();
      return;
    }
    this.formValue.emit({
      room: this.roomForm.getRawValue(),
      image: this.selectedImage,
    });
  }
  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedImage = input.files[0];
    }
  }
}
