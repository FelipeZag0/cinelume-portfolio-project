import { Component, computed, ViewChild } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, RouterLinkActive } from "@angular/router"
import { AuthService } from "../../../core/services/auth.service"
import { MobileMenuComponent } from "../mobile-menu/mobile-menu.component"

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MobileMenuComponent],
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"]
})
export class HeaderComponent {
  isAuthenticated = computed(() => this.authService.isAuthenticated())
  currentUser = computed(() => this.authService.currentUser())

  @ViewChild("mobileMenu") mobileMenu!: MobileMenuComponent

  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout()
  }

  openMobileMenu(): void {
    this.mobileMenu.open()
  }
}
