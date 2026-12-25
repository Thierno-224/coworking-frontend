import { provideHttpClient, withInterceptors, HttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth-service';
import { authInterceptor } from '../../core/interceptors/auth.interceptor';

describe('Session', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  });

  afterEach(() => {
    sessionStorage.removeItem('auth_token');
    TestBed.inject(HttpTestingController).verify();
  });

  it('ignore une session illisible sans bloquer le démarrage', () => {
    sessionStorage.setItem('auth_token', 'invalide');
    expect(TestBed.inject(AuthService).isConnected()).toBeFalse();
    expect(sessionStorage.getItem('auth_token')).toBeNull();
  });

  it('réserve le jeton aux requêtes de l’API locale', () => {
    const payload = btoa(
      JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 60, role: 'ROLE_USER' }),
    );
    const token = 'test.' + payload + '.test';
    sessionStorage.setItem('auth_token', token);
    const http = TestBed.inject(HttpClient);
    const requests = TestBed.inject(HttpTestingController);
    http.get('/api/reservation/me').subscribe();
    const local = requests.expectOne('/api/reservation/me');
    expect(local.request.headers.get('Authorization')).toBe('Bearer ' + token);
    local.flush([]);
    http.get('https://example.test/').subscribe();
    const other = requests.expectOne('https://example.test/');
    expect(other.request.headers.has('Authorization')).toBeFalse();
    other.flush({});
  });
});
