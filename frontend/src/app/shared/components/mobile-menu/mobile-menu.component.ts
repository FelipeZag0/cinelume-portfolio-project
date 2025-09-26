import { Component, signal, computed } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, RouterLinkActive } from "@angular/router"
import { AuthService } from "../../../core/services/auth.service"

@Component({
  selector: "app-mobile-menu",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: "./mobile-menu.component.html",
  styleUrls: ["./mobile-menu.component.scss"]
})
export class MobileMenuComponent {
  isOpen = signal(false)
  isAuthenticated = computed(() => this.authService.isAuthenticated())
  currentUser = computed(() => this.authService.currentUser())

  constructor(private authService: AuthService) {}

  open(): void {
    this.isOpen.set(true)
    document.body.style.overflow = "hidden"
  }

  close(): void {
    this.isOpen.set(false)
    document.body.style.overflow = ""
  }

  logout(): void {
    this.authService.logout()
    this.close()
  }
}
