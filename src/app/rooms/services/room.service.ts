import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {RoomModel, RoomWriteModel} from '../models/room-model';
import {Observable} from 'rxjs';
import {environment} from '../../../environment/environment.dev';

@Injectable({
  providedIn : "root"
})

export class RoomService {
  private http : HttpClient = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getAllRoom() : Observable<RoomModel[]> {
    return this.http.get<RoomModel[]>(`${this.apiUrl}/room`);
  }

  getRoomById(id : number) : Observable<RoomModel> {
    return this.http.get<RoomModel>(`${this.apiUrl}/room/${id}`);
  }

  createRoom(room: RoomWriteModel, image: File): Observable<RoomModel> {

    const formData = new FormData();

    formData.append(
      'room',
      new Blob(
        [JSON.stringify(room)],
        { type: 'application/json' }
      )
    );
    formData.append('image', image);

    return this.http.post<RoomModel>(
      `${this.apiUrl}/room`,
      formData
    );
  }

  deleteRoom(id: number) : Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/room/${id}`)
  }


  updateRoom(
    id: number,
    room: RoomWriteModel,
    image: File | null
  ): Observable<RoomModel> {

    const formData = new FormData();

    formData.append(
      "room",
      new Blob(
        [JSON.stringify(room)],
        { type: "application/json" }
      )
    );

    if (image) {
      formData.append("image", image);
    }

    return this.http.put<RoomModel>(
      `${this.apiUrl}/room/${id}`,
      formData
    );
  }
}
