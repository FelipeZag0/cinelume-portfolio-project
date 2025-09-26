import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false,
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    // Log detalhado do formulário
    console.log('--- Formulário Submetido ---');
    console.log('Valor:', this.loginForm.value);
    console.log('É válido?', this.loginForm.valid);

    // Se houver erros específicos, vamos vê-los
    console.log('Erros (username):', this.loginForm.get('username')?.errors);
    console.log('Erros (password):', this.loginForm.get('password')?.errors);
    console.log('--------------------------');

    this.errorMessage = null;
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: () => {
          this.errorMessage = 'Credenciais inválidas. Tente novamente.';
        },
      });
    }
  }
}
