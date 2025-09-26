import { Component, signal } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormBuilder, type FormGroup, Validators, ReactiveFormsModule } from "@angular/forms"
import { Router, RouterLink } from "@angular/router"
import { ListService } from "../../../../core/services/list.service"

@Component({
  selector: "app-create-list",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: "./create-list.component.html",
  styleUrls: ["./create-list.component.scss"]
})

export class CreateListComponent {
  createListForm: FormGroup
  isLoading = signal(false)
  errorMessage = signal("")
  successMessage = signal("")

  constructor(
    private fb: FormBuilder,
    private listService: ListService,
    private router: Router,
  ) {
    this.createListForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    })
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.createListForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }

  onSubmit(): void {
    if (this.createListForm.valid) {
      this.isLoading.set(true)
      this.errorMessage.set("")
      this.successMessage.set("")

      this.listService.createList(this.createListForm.value).subscribe({
        next: (newList) => {
          this.isLoading.set(false)
          this.successMessage.set("Lista criada com sucesso! Redirecionando...")
          setTimeout(() => {
            this.router.navigate(["/lists", newList.id])
          }, 1500)
        },
        error: (error) => {
          this.isLoading.set(false)
          this.handleError(error)
        },
      })
    }
  }

  private handleError(error: any): void {
    if (error.status === 400) {
      this.errorMessage.set("Dados inválidos. Verifique o nome da lista.")
    } else if (error.status === 0) {
      this.errorMessage.set("Erro de conexão. Verifique sua internet.")
    } else if (error.status === 401) {
      this.errorMessage.set("Sessão expirada. Faça login novamente.")
    } else if (error.status >= 500) {
      this.errorMessage.set("Erro interno do servidor. Tente novamente.")
    } else {
      this.errorMessage.set("Erro ao criar lista. Tente novamente.")
    }
  }
}
