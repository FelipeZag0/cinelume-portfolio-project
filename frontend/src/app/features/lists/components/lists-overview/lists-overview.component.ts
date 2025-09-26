import { Component, type OnInit, signal } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink } from "@angular/router"
import { ListService } from "../../../../core/services/list.service"
import type { MovieListResponse } from "../../../../core/models/movie.model"

@Component({
  selector: "app-lists-overview",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./lists-overview.component.html",
  styleUrls: ["./lists-overview.component.scss"]
})
export class ListsOverviewComponent implements OnInit {
  lists = signal<MovieListResponse[]>([])
  isLoading = signal(false)
  errorMessage = signal("")

  constructor(private listService: ListService) {}

  ngOnInit(): void {
    this.loadLists()
  }

  loadLists(): void {
    this.isLoading.set(true)
    this.errorMessage.set("")

    this.listService.getUserLists().subscribe({
      next: (lists) => {
        this.lists.set(lists)
        this.isLoading.set(false)
      },
      error: (error) => {
        this.isLoading.set(false)
        this.handleError(error)
      },
    })
  }

  deleteList(listId: number, listName: string): void {
    if (confirm(`Tem certeza que deseja excluir a lista "${listName}"?`)) {
      this.listService.deleteList(listId).subscribe({
        next: () => {
          // Remove the list from the current lists
          const currentLists = this.lists()
          this.lists.set(currentLists.filter((list) => list.id !== listId))
        },
        error: (error) => {
          this.handleError(error)
        },
      })
    }
  }

  private handleError(error: any): void {
    if (error.status === 0) {
      this.errorMessage.set("Erro de conexão. Verifique sua internet.")
    } else if (error.status === 401) {
      this.errorMessage.set("Sessão expirada. Faça login novamente.")
    } else if (error.status >= 500) {
      this.errorMessage.set("Erro interno do servidor. Tente novamente.")
    } else {
      this.errorMessage.set("Erro ao carregar listas. Tente novamente.")
    }
  }
}
