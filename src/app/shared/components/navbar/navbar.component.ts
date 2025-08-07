import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Output() menuToggle = new EventEmitter<void>();
  @Output() themeToggle = new EventEmitter<void>();

  constructor(private router: Router) {}

  onMenuToggle() {
    this.menuToggle.emit();
  }

  onThemeToggle() {
    this.themeToggle.emit();
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
} 