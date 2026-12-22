import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environment/environment.dev';
import {Observable, tap, timestamp} from 'rxjs';
import {LoginResponse} from '../model/login-response';
import {LoginRequest} from '../model/login-request';
import {JwtPayloadModel} from '../model/jwt-payload-model';
import {RegisterRequest} from '../model/registerRequest';

@Injectable({
  providedIn : 'root'
})

export class AuthService {
  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;
  private readonly TOKEN_KEY = 'auth_token';
  private connected = signal(false);
  private admin = signal(false);
  isAdmin = this.admin.asReadonly();
  isConnected = this.connected.asReadonly();

  login(user : LoginRequest) : Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, user).pipe(
      tap(response => {
        this.saveToken(response.token);
        this.initializeAuth();
      })
    );
  }

  register(register: RegisterRequest): Observable<string> {
    return this.http.post(`${this.apiUrl}/auth/register`, register,
      { responseType: 'text' }
    );
  }

  constructor() {
    this.initializeAuth();
  }

  logout() : void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.initializeAuth();
  }

  private saveToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private decodeToken(token: string): JwtPayloadModel {
    const payload = token.split('.')[1];

    const decodedPayload = atob(
      payload.replace(/-/g, '+').replace(/_/g, '/')
    );

    return JSON.parse(decodedPayload) as JwtPayloadModel;
  }

  private initializeAuth() : void {
    const token = this.getToken();
    if (!token) {
      this.connected.set(false);
      this.admin.set(false);
      return;
    }
    const payload = this.decodeToken(token);
    if (payload.exp < Date.now() / 1000) {
      this.logout();
      return;
    }
    if (payload.role === "ROLE_ADMIN") {
      this.admin.set(true);
    }
    this.connected.set(true);
  }
}
