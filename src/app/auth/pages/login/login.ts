import {Component, inject} from '@angular/core';
import {AuthService} from '../../services/auth-service';
import {NonNullableFormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {CardModule} from 'primeng/card';
import {ButtonDirective} from 'primeng/button';
import {InputText} from 'primeng/inputtext';
import {PasswordModule} from 'primeng/password';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CardModule, ButtonDirective, InputText, PasswordModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private authService = inject(AuthService);
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);

  errorMessage = "";
  loginForm = this.fb.group({
    username : ['', [Validators.required, Validators.email]],
    password : ['', [Validators.required]]
  });

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }
    this.authService.login(this.loginForm.getRawValue()).subscribe({
      next: () => {
        void this.router.navigate(['rooms']);
      },
      error: () => {
        this.errorMessage = "Vos identifiants sont incorrectes";
      }
    })
  }
}
