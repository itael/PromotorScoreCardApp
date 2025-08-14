import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../../../services/auth.service';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <h1>Promotor Score Card App</h1>
      <div class="user-info">
        <span>Welcome, {{ currentUser?.username }}!</span>
        <span class="role-badge" [class]="'role-' + currentUser?.role">{{ currentUser?.role }}</span>
        <button (click)="logout()" class="btn btn-outline">Logout</button>
      </div>
    </header>

    <nav class="navigation">
      <ul>
        <li><a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Dashboard</a></li>
        <li class="dropdown" (mouseenter)="showManagementMenu = true" (mouseleave)="showManagementMenu = false">
          <a href="#" class="dropdown-toggle" [class.active]="isManagementRouteActive()">
            Management <span class="dropdown-arrow">▼</span>
          </a>
          <ul class="dropdown-menu" [class.show]="showManagementMenu">
            <li *ngIf="hasAdminAccess">
              <a routerLink="/users" routerLinkActive="active">User Management</a>
            </li>
            <li *ngIf="hasAdminAccess">
              <a routerLink="/roles" routerLinkActive="active">Role Management</a>
            </li>
            <li *ngIf="hasAdminAccess">
              <a routerLink="/pages" routerLinkActive="active">Page Management</a>
            </li>
            <li *ngIf="hasManagerAccess">
              <a routerLink="/reports" routerLinkActive="active">Reports</a>
            </li>
          </ul>
        </li>
        <li><a routerLink="/promotor-form" routerLinkActive="active">Registro Promotor</a></li>
      </ul>
    </nav>
  `,
  styles: [`
    .header {
      background: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header h1 {
      margin: 0;
      color: #007bff;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .role-badge {
      padding: 0.25rem 0.5rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: bold;
      text-transform: uppercase;
    }

    .role-admin { background-color: #dc3545; color: white; }
    .role-manager { background-color: #ffc107; color: black; }
    .role-user { background-color: #28a745; color: white; }

    .navigation {
      background: #343a40;
      padding: 0;
    }

    .navigation ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
    }

    .navigation li {
      margin: 0;
    }

    .navigation a {
      display: block;
      padding: 1rem 1.5rem;
      color: #adb5bd;
      text-decoration: none;
      transition: all 0.3s;
    }

    .navigation a:hover,
    .navigation a.active {
      background-color: #495057;
      color: white;
    }

    /* Dropdown Styles */
    .dropdown {
      position: relative;
    }

    .dropdown-toggle {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .dropdown-arrow {
      font-size: 0.75rem;
      transition: transform 0.3s;
    }

    .dropdown:hover .dropdown-arrow {
      transform: rotate(180deg);
    }

    .dropdown-menu {
      position: absolute;
      top: 100%;
      left: 0;
      background: white;
      border: 1px solid #dee2e6;
      border-radius: 4px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      min-width: 200px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.3s ease;
      z-index: 1000;
      list-style: none;
      margin: 0;
      padding: 0.5rem 0;
    }

    .dropdown-menu.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .dropdown-menu li {
      margin: 0;
    }

    .dropdown-menu a {
      color: #343a40;
      padding: 0.75rem 1rem;
      border-bottom: none;
      font-size: 0.875rem;
    }

    .dropdown-menu a:hover,
    .dropdown-menu a.active {
      background-color: #f8f9fa;
      color: #007bff;
    }

    .btn {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s;
      font-size: 0.875rem;
    }

    .btn-outline {
      background-color: transparent;
      border: 1px solid #007bff;
      color: #007bff;
    }

    .btn-outline:hover {
      background-color: #007bff;
      color: white;
    }
  `]
})
export class NavigationComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser: User | null = null;
  showManagementMenu = false;

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
  }

  get hasAdminAccess(): boolean {
    return this.currentUser?.role === 'admin';
  }

  get hasManagerAccess(): boolean {
    return this.currentUser?.role === 'manager' || this.currentUser?.role === 'admin';
  }

  isManagementRouteActive(): boolean {
    const managementRoutes = ['/users', '/roles', '/pages', '/reports'];
    const currentRoute = this.router.url;
    return managementRoutes.some(route => currentRoute.startsWith(route));
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
