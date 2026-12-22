import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UpdateUserRequest, UserModel} from '../models/user-model';
import {Observable} from 'rxjs';
import {environment} from '../../../environment/environment.dev';

@Injectable({
  providedIn: "root"
})

export class UserService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  deleteUser(id :number) : Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/user/${id}`)
  }

  makeAdmin(id :number) : Observable<UserModel> {
    return this.http.put<UserModel>(`${this.apiUrl}/admin/user/${id}/make-admin`, null);
  }

  updateUser(id : number, rawValue: UpdateUserRequest): Observable<UpdateUserRequest> {
    return this.http.put<UserModel>(`${this.apiUrl}/admin/user/${id}`, rawValue)
  }

  updateMyProfile(user : UpdateUserRequest) : Observable<UserModel> {
    return this.http.put<UserModel>(`${this.apiUrl}/user/me`, user)
  }

  getUserById(id : number) : Observable<UserModel> {
    return this.http.get<UserModel>(`${this.apiUrl}/admin/user/${id}`)
  }

  searchUsers(search: string): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(
      `${this.apiUrl}/admin/user`,
      {
        params: {
          search
        }
      }
    );
  }

  getMyProfile() : Observable<UserModel> {
    return this.http.get<UserModel>(`${this.apiUrl}/user/me`)
  }
}


