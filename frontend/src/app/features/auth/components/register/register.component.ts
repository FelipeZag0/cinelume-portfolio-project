import { Component, signal } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormBuilder, type FormGroup, Validators, ReactiveFormsModule } from "@angular/forms"
import { Router, RouterLink } from "@angular/router"
import { AuthService } from "../../../../core/services/auth.service"

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: "./register.component.html", 
  styleUrls: ["./register.component.scss"]
})

  export class RegisterComponent {
  registerForm: FormGroup
  isLoading = signal(false)
  errorMessage = signal("")
  successMessage = signal("")

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.registerForm = this.fb.group(
      {
        username: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
        password: ["", [Validators.required, Validators.minLength(8), Validators.maxLength(80)]],
        confirmPassword: ["", [Validators.required]],
      },
      { validators: this.passwordMatchValidator },
    )
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get("password")
    const confirmPassword = form.get("confirmPassword")

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true })
    } else if (confirmPassword?.errors?.["passwordMismatch"]) {
      delete confirmPassword.errors["passwordMismatch"]
      if (Object.keys(confirmPassword.errors).length === 0) {
        confirmPassword.setErrors(null)
      }
    }

    return null
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading.set(true)
      this.errorMessage.set("")
      this.successMessage.set("")

      const { username, password } = this.registerForm.value

      this.authService.register({ username, password }).subscribe({
        next: () => {
          this.isLoading.set(false)
          this.successMessage.set("Conta criada com sucesso! Redirecionando para o login...")
          setTimeout(() => {
            this.router.navigate(["/auth/login"])
          }, 2000)
        },
        error: (error) => {
          this.isLoading.set(false)
          if (error.status === 400) {
            this.errorMessage.set("Dados inválidos. Verifique os campos.")
          } else if (error.status === 409) {
            this.errorMessage.set("Nome de usuário já existe.")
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
