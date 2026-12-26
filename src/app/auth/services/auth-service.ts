import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environment/environment.dev';
import { LoginResponse } from '../model/login-response';
import { LoginRequest } from '../model/login-request';
import { RegisterRequest } from '../model/registerRequest';
import { JwtPayloadModel } from '../model/jwt-payload-model';

const TOKEN_KEY = 'auth_token';

// Indications pour l'interface uniquement. Les droits restent contrôlés par l'API.
function readSession(token: string | null) {
  if (!token) return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload: JwtPayloadModel = JSON.parse(
      atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')),
    );
    if (!Number.isFinite(payload.exp) || payload.exp * 1000 <= Date.now()) return null;
    return { token, role: payload.role, expiresAt: payload.exp * 1000 };
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly session = signal(readSession(sessionStorage.getItem(TOKEN_KEY)));
  readonly isAdmin = computed(() => this.session()?.role === 'ROLE_ADMIN');
  readonly isConnected = computed(() => this.session() !== null);

  constructor() {
    localStorage.removeItem(TOKEN_KEY);
    if (!this.session()) sessionStorage.removeItem(TOKEN_KEY);
  }

  login(user: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, user).pipe(
      tap(({ token }) => {
        const session = readSession(token);
        if (!session) throw new Error('Session invalide');
        sessionStorage.setItem(TOKEN_KEY, token);
        this.session.set(session);
      }),
    );
  }

  register(user: RegisterRequest): Observable<string> {
    return this.http.post(`${environment.apiUrl}/auth/register`, user, { responseType: 'text' });
  }

  getToken(): string | null {
    const session = this.session();
    if (session && session.expiresAt <= Date.now()) this.logout();
    return this.session()?.token ?? null;
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    this.session.set(null);
  }
}
