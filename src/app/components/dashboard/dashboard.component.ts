import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { PageService, Page } from '../../services/page.service';
import { NavigationComponent } from '../shared/navigation/navigation.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NavigationComponent],
  template: `
    <div class="dashboard-container">
      <app-navigation></app-navigation>

      
      <main class="main-content">
        <div class="welcome-section">
          <h2>Dashboard</h2>
          <p>Welcome to your dashboard! Here's an overview of what you can access:</p>
          
          <div class="stats-grid">
            <div class="stat-card">
              <h3>Your Role</h3>
              <p class="stat-value">{{ currentUser?.role | titlecase }}</p>
            </div>
            <div class="stat-card">
              <h3>Accessible Pages</h3>
              <p class="stat-value">{{ accessiblePages.length }}</p>
            </div>
            <div class="stat-card">
              <h3>Account Status</h3>
              <p class="stat-value" [class]="currentUser?.isActive ? 'active' : 'inactive'">
                {{ currentUser?.isActive ? 'Active' : 'Inactive' }}
              </p>
            </div>
            <div class="stat-card">
              <h3>Member Since</h3>
              <p class="stat-value">{{ currentUser?.createdAt | date:'shortDate' }}</p>
            </div>
          </div>

          <div class="quick-actions">
            <h3>Quick Actions</h3>
            <div class="action-buttons">
              <button 
                *ngIf="hasAdminAccess" 
                (click)="navigateTo('/users')" 
                class="btn btn-primary"
              >
                Manage Users
              </button>
              <button 
                *ngIf="hasAdminAccess" 
                (click)="navigateTo('/roles')" 
                class="btn btn-primary"
              >
                Manage Roles
              </button>
              <button 
                *ngIf="hasAdminAccess" 
                (click)="navigateTo('/pages')" 
                class="btn btn-primary"
              >
                Manage Pages
              </button>
              <button 
                *ngIf="hasManagerAccess" 
                (click)="navigateTo('/reports')" 
                class="btn btn-secondary"
              >
                View Reports
              </button>
              <button 
                (click)="navigateTo('/promotor-form')" 
                class="btn btn-info"
              >
                Registro de Promotor
              </button>
            </div>
          </div>

          <div class="accessible-pages">
            <h3>Your Accessible Pages</h3>
            <div class="page-list">
              <div *ngFor="let page of accessiblePages" class="page-item">
                <h4>{{ page.title }}</h4>
                <p>Required Role: <span class="role-badge" [class]="'role-' + page.requiredRole">{{ page.requiredRole }}</span></p>
                <button (click)="navigateTo(page.route)" class="btn btn-sm">Visit Page</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background-color: #f8f9fa;
    }

    .main-content {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .main-content {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .welcome-section h2 {
      color: #343a40;
      margin-bottom: 1rem;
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

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin: 2rem 0;
    }

    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      text-align: center;
    }

    .stat-card h3 {
      margin: 0 0 0.5rem 0;
      color: #6c757d;
      font-size: 0.875rem;
      text-transform: uppercase;
    }

    .stat-value {
      margin: 0;
      font-size: 1.5rem;
      font-weight: bold;
      color: #007bff;
    }

    .stat-value.active { color: #28a745; }
    .stat-value.inactive { color: #dc3545; }

    .quick-actions {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin: 2rem 0;
    }

    .quick-actions h3 {
      margin: 0 0 1rem 0;
      color: #343a40;
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .accessible-pages {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .accessible-pages h3 {
      margin: 0 0 1rem 0;
      color: #343a40;
    }

    .page-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
    }

    .page-item {
      border: 1px solid #dee2e6;
      padding: 1rem;
      border-radius: 6px;
      background: #f8f9fa;
    }

    .page-item h4 {
      margin: 0 0 0.5rem 0;
      color: #007bff;
    }

    .page-item p {
      margin: 0 0 1rem 0;
      color: #6c757d;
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

    .btn-primary {
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background-color: #0056b3;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #545b62;
    }

    .btn-info {
      background-color: #17a2b8;
      color: white;
    }

    .btn-info:hover {
      background-color: #138496;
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

    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }
  `]
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private pageService = inject(PageService);
  private router = inject(Router);

  currentUser: User | null = null;
  accessiblePages: Page[] = [];

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser) {
      this.accessiblePages = this.pageService.getAccessiblePages(this.currentUser.role)
        .filter(page => page.route !== '/dashboard'); // Exclude dashboard from the list
    }
  }

  get hasAdminAccess(): boolean {
    return this.currentUser?.role === 'admin';
  }

  get hasManagerAccess(): boolean {
    return this.currentUser?.role === 'manager' || this.currentUser?.role === 'admin';
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}
