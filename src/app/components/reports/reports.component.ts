import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { RoleService, Role } from '../../services/role.service';
import { PageService, Page } from '../../services/page.service';
import { NavigationComponent } from '../shared/navigation/navigation.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, RouterModule, NavigationComponent],
  template: `
    <div class="reports-container">
      <app-navigation></app-navigation>
      
      <div class="content-wrapper">
        <header class="page-header">
          <h1>Reports Dashboard</h1>
          <div class="last-updated">
            Last updated: {{ lastUpdated | date:'medium' }}
          </div>
        </header>

      <!-- Summary Cards -->
      <div class="summary-grid">
        <div class="summary-card">
          <div class="card-icon users">👥</div>
          <div class="card-content">
            <h3>Total Users</h3>
            <div class="stat-number">{{ totalUsers }}</div>
            <div class="stat-detail">{{ activeUsers }} active</div>
          </div>
        </div>

        <div class="summary-card">
          <div class="card-icon roles">🎭</div>
          <div class="card-content">
            <h3>Total Roles</h3>
            <div class="stat-number">{{ totalRoles }}</div>
            <div class="stat-detail">{{ activeRoles }} active</div>
          </div>
        </div>

        <div class="summary-card">
          <div class="card-icon pages">📄</div>
          <div class="card-content">
            <h3>Total Pages</h3>
            <div class="stat-number">{{ totalPages }}</div>
            <div class="stat-detail">{{ activePages }} active</div>
          </div>
        </div>

        <div class="summary-card">
          <div class="card-icon activity">📊</div>
          <div class="card-content">
            <h3>System Health</h3>
            <div class="stat-number health-good">Good</div>
            <div class="stat-detail">All systems operational</div>
          </div>
        </div>
      </div>

      <!-- User Analytics -->
      <div class="report-section">
        <h2>User Analytics</h2>
        <div class="analytics-grid">
          <div class="chart-card">
            <h3>Users by Role</h3>
            <div class="role-chart">
              <div *ngFor="let stat of userRoleStats" class="role-stat">
                <div class="role-bar">
                  <div 
                    class="role-fill" 
                    [style.width.%]="(stat.count / totalUsers) * 100"
                    [class]="'role-' + stat.role"
                  ></div>
                </div>
                <div class="role-info">
                  <span class="role-name">{{ stat.role | titlecase }}</span>
                  <span class="role-count">{{ stat.count }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="chart-card">
            <h3>User Status Distribution</h3>
            <div class="status-chart">
              <div class="pie-chart">
                <div class="pie-active" [style.--percentage]="(activeUsers / totalUsers) * 100"></div>
              </div>
              <div class="status-legend">
                <div class="legend-item">
                  <span class="legend-color active"></span>
                  <span>Active: {{ activeUsers }}</span>
                </div>
                <div class="legend-item">
                  <span class="legend-color inactive"></span>
                  <span>Inactive: {{ totalUsers - activeUsers }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="report-section">
        <h2>Recent Activity</h2>
        <div class="activity-card">
          <div class="activity-list">
            <div *ngFor="let activity of recentActivities" class="activity-item">
              <div class="activity-icon" [class]="activity.type">{{ activity.icon }}</div>
              <div class="activity-content">
                <div class="activity-description">{{ activity.description }}</div>
                <div class="activity-time">{{ activity.timestamp | date:'short' }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Detailed Tables -->
      <div class="report-section">
        <h2>Detailed Reports</h2>
        <div class="tables-grid">
          <!-- Users Table -->
          <div class="table-card">
            <h3>User Details</h3>
            <div class="table-container">
              <table class="report-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let user of users.slice(0, 5)">
                    <td>{{ user.username }}</td>
                    <td>
                      <span class="role-badge" [class]="'role-' + user.role">
                        {{ user.role | titlecase }}
                      </span>
                    </td>
                    <td>
                      <span class="status-badge" [class]="user.isActive ? 'active' : 'inactive'">
                        {{ user.isActive ? 'Active' : 'Inactive' }}
                      </span>
                    </td>
                    <td>{{ user.createdAt | date:'shortDate' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Pages Table -->
          <div class="table-card">
            <h3>Page Access Requirements</h3>
            <div class="table-container">
              <table class="report-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Route</th>
                    <th>Required Role</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let page of pages.slice(0, 5)">
                    <td>{{ page.title }}</td>
                    <td><code>{{ page.route }}</code></td>
                    <td>
                      <span class="role-badge" [class]="'role-' + page.requiredRole">
                        {{ page.requiredRole | titlecase }}
                      </span>
                    </td>
                    <td>
                      <span class="status-badge" [class]="page.isActive ? 'active' : 'inactive'">
                        {{ page.isActive ? 'Active' : 'Inactive' }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

        <!-- Navigation -->
        <nav class="page-nav">
          <a routerLink="/dashboard" class="btn btn-outline">← Back to Dashboard</a>
        </nav>
      </div>
    </div>
  `,
  styles: [`
    .reports-container {
      min-height: 100vh;
      background-color: #f8f9fa;
    }

    .content-wrapper {
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .page-header h1 {
      margin: 0;
      color: #343a40;
    }

    .last-updated {
      color: #6c757d;
      font-size: 0.875rem;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .summary-card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .card-icon {
      font-size: 2.5rem;
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .card-icon.users { background-color: #e3f2fd; }
    .card-icon.roles { background-color: #fff3e0; }
    .card-icon.pages { background-color: #e8f5e8; }
    .card-icon.activity { background-color: #fce4ec; }

    .card-content h3 {
      margin: 0 0 0.5rem 0;
      color: #6c757d;
      font-size: 0.875rem;
      text-transform: uppercase;
      font-weight: 600;
    }

    .stat-number {
      font-size: 2rem;
      font-weight: bold;
      color: #343a40;
      margin-bottom: 0.25rem;
    }

    .stat-number.health-good {
      color: #28a745;
    }

    .stat-detail {
      color: #6c757d;
      font-size: 0.875rem;
    }

    .report-section {
      margin-bottom: 3rem;
    }

    .report-section h2 {
      color: #343a40;
      margin-bottom: 1.5rem;
      font-size: 1.5rem;
    }

    .analytics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 2rem;
    }

    .chart-card, .activity-card, .table-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .chart-card h3, .table-card h3 {
      margin: 0 0 1.5rem 0;
      color: #007bff;
      font-size: 1.25rem;
    }

    .role-chart {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .role-stat {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .role-bar {
      flex: 1;
      height: 20px;
      background-color: #e9ecef;
      border-radius: 10px;
      overflow: hidden;
    }

    .role-fill {
      height: 100%;
      transition: width 0.3s ease;
    }

    .role-fill.role-admin { background-color: #dc3545; }
    .role-fill.role-manager { background-color: #ffc107; }
    .role-fill.role-user { background-color: #28a745; }

    .role-info {
      display: flex;
      flex-direction: column;
      min-width: 80px;
    }

    .role-name {
      font-weight: 600;
      color: #343a40;
    }

    .role-count {
      color: #6c757d;
      font-size: 0.875rem;
    }

    .status-chart {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .pie-chart {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: conic-gradient(
        #28a745 0deg calc(var(--percentage) * 3.6deg),
        #dc3545 calc(var(--percentage) * 3.6deg) 360deg
      );
    }

    .status-legend {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .legend-color {
      width: 16px;
      height: 16px;
      border-radius: 4px;
    }

    .legend-color.active { background-color: #28a745; }
    .legend-color.inactive { background-color: #dc3545; }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background-color: #f8f9fa;
      border-radius: 6px;
    }

    .activity-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
    }

    .activity-icon.user { background-color: #e3f2fd; }
    .activity-icon.role { background-color: #fff3e0; }
    .activity-icon.page { background-color: #e8f5e8; }

    .activity-content {
      flex: 1;
    }

    .activity-description {
      font-weight: 500;
      color: #343a40;
    }

    .activity-time {
      color: #6c757d;
      font-size: 0.875rem;
    }

    .tables-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 2rem;
    }

    .table-container {
      overflow-x: auto;
    }

    .report-table {
      width: 100%;
      border-collapse: collapse;
    }

    .report-table th {
      background-color: #f8f9fa;
      padding: 0.75rem;
      text-align: left;
      font-weight: 600;
      color: #495057;
      border-bottom: 2px solid #dee2e6;
    }

    .report-table td {
      padding: 0.75rem;
      border-bottom: 1px solid #dee2e6;
    }

    .report-table tr:hover {
      background-color: #f8f9fa;
    }

    .report-table code {
      background-color: #e9ecef;
      padding: 0.125rem 0.25rem;
      border-radius: 3px;
      font-size: 0.875rem;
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

    .status-badge {
      padding: 0.25rem 0.5rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: bold;
    }

    .status-badge.active { background-color: #d4edda; color: #155724; }
    .status-badge.inactive { background-color: #f8d7da; color: #721c24; }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s;
      font-size: 1rem;
    }

    .btn-outline {
      background-color: transparent;
      border: 2px solid #007bff;
      color: #007bff;
    }

    .btn-outline:hover {
      background-color: #007bff;
      color: white;
    }

    .page-nav {
      text-align: center;
      margin-top: 2rem;
    }

    @media (max-width: 768px) {
      .summary-grid {
        grid-template-columns: 1fr;
      }

      .analytics-grid,
      .tables-grid {
        grid-template-columns: 1fr;
      }

      .status-chart {
        flex-direction: column;
        text-align: center;
      }

      .reports-container {
        padding: 1rem;
      }
    }
  `]
})
export class ReportsComponent implements OnInit {
  private authService = inject(AuthService);
  private userService = inject(UserService);
  private roleService = inject(RoleService);
  private pageService = inject(PageService);

  users: User[] = [];
  roles: Role[] = [];
  pages: Page[] = [];
  lastUpdated = new Date();

  // Stats
  totalUsers = 0;
  activeUsers = 0;
  totalRoles = 0;
  activeRoles = 0;
  totalPages = 0;
  activePages = 0;

  userRoleStats: { role: string; count: number }[] = [];
  recentActivities = [
    {
      type: 'user',
      icon: '👤',
      description: 'New user registered',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      type: 'role',
      icon: '🎭',
      description: 'Role permissions updated',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
    },
    {
      type: 'page',
      icon: '📄',
      description: 'New page created',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
    },
    {
      type: 'user',
      icon: '👤',
      description: 'User status changed',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) // 8 hours ago
    }
  ];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    // Load users
    this.userService.users$.subscribe(users => {
      this.users = users;
      this.calculateUserStats();
    });

    // Load roles
    this.roleService.roles$.subscribe(roles => {
      this.roles = roles;
      this.calculateRoleStats();
    });

    // Load pages
    this.pageService.pages$.subscribe(pages => {
      this.pages = pages;
      this.calculatePageStats();
    });
  }

  calculateUserStats() {
    this.totalUsers = this.users.length;
    this.activeUsers = this.users.filter(u => u.isActive).length;

    // Calculate user role distribution
    const roleCount: { [key: string]: number } = {};
    this.users.forEach(user => {
      roleCount[user.role] = (roleCount[user.role] || 0) + 1;
    });

    this.userRoleStats = Object.entries(roleCount).map(([role, count]) => ({
      role,
      count
    }));
  }

  calculateRoleStats() {
    this.totalRoles = this.roles.length;
    this.activeRoles = this.roles.filter(r => r.isActive).length;
  }

  calculatePageStats() {
    this.totalPages = this.pages.length;
    this.activePages = this.pages.filter(p => p.isActive).length;
  }
}
