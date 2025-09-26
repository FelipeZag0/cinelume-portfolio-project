import { Component, signal } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormBuilder, type FormGroup, Validators, ReactiveFormsModule } from "@angular/forms"
import { Router, RouterLink } from "@angular/router"
import { AuthService } from "../../../../core/services/auth.service"

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"]
})

export class LoginComponent {
  loginForm: FormGroup
  isLoading = signal(false)
  errorMessage = signal("")

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      username: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      password: ["", [Validators.required, Validators.minLength(8), Validators.maxLength(80)]],
    })
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true)
      this.errorMessage.set("")

      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          this.router.navigate(["/movies"])
        },
        error: (error) => {
          this.isLoading.set(false)
          if (error.status === 401) {
            this.errorMessage.set("Usuário ou senha incorretos")
          } else if (error.status === 0) {
            this.errorMessage.set("Erro de conexão. Verifique sua internet.")
          } else {
            this.errorMessage.set("Erro interno do servidor. Tente novamente.")
          }
        },
      })
    }
  }
}
