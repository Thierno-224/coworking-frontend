import { ActivatedRoute } from '@angular/router';
import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    CardModule,
    ButtonDirective,
    InputText,
    PasswordModule,
    RouterLink,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  errorMessage = '';
  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }
    this.authService.login(this.loginForm.getRawValue()).subscribe({
      next: () => {
        const target = this.route.snapshot.queryParamMap.get('returnUrl');
        void this.router.navigateByUrl(
          target?.startsWith('/') && !target.startsWith('//') ? target : '/rooms',
        );
      },
      error: (error) => {
        this.errorMessage =
          error.status === 401
            ? 'Identifiants incorrects.'
            : 'Connexion impossible. Réessayez dans un instant.';
      },
    });
  }
}
