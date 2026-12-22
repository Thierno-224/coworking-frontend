import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {AuthService} from '../../../auth/services/auth-service';
import {ButtonModule} from 'primeng/button';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ButtonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
  standalone: true
})
export class Header {

  private router = inject(Router);
  private authService = inject(AuthService);

  logOut(): void {
    this.authService.logout();
    void this.router.navigate(['auth/login']);
  }

  isConnected = this.authService.isConnected;

  mobileMenuOpen = signal(false);

  toggleMenu(): void {
    this.mobileMenuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
