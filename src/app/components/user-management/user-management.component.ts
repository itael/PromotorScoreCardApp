import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { User } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { RoleService, Role } from '../../services/role.service';
import { NavigationComponent } from '../shared/navigation/navigation.component';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavigationComponent],
  template: `
    <div class="user-management-container">
      <app-navigation></app-navigation>
      
      <div class="content-wrapper">
        <header class="page-header">
          <h1>User Management</h1>
          <button (click)="showCreateForm = !showCreateForm" class="btn btn-primary">
            {{ showCreateForm ? 'Cancel' : 'Add New User' }}
          </button>
        </header>

      <!-- Create User Form -->
      <div *ngIf="showCreateForm" class="form-card">
        <h3>{{ editingUser ? 'Edit User' : 'Create New User' }}</h3>
        <form (ngSubmit)="submitUser()" #userForm="ngForm">
          <div class="form-row">
            <div class="form-group">
              <label for="username">Username:</label>
              <input 
                type="text" 
                id="username"
                name="username"
                [(ngModel)]="userFormData.username" 
                required
                #username="ngModel"
                class="form-control"
              >
              <div *ngIf="username.invalid && username.touched" class="error">
                Username is required
              </div>
            </div>
            
            <div class="form-group">
              <label for="email">Email:</label>
              <input 
                type="email" 
                id="email"
                name="email"
                [(ngModel)]="userFormData.email" 
                required
                email
                #email="ngModel"
                class="form-control"
              >
              <div *ngIf="email.invalid && email.touched" class="error">
                Valid email is required
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="role">Role:</label>
              <select 
                id="role"
                name="role"
                [(ngModel)]="userFormData.role" 
                required
                #role="ngModel"
                class="form-control"
              >
                <option value="">Select a role</option>
                <option *ngFor="let role of roles" [value]="role.name">{{ role.name | titlecase }}</option>
              </select>
              <div *ngIf="role.invalid && role.touched" class="error">
                Role is required
              </div>
            </div>

            <div class="form-group">
              <label class="checkbox-label">
                <input 
                  type="checkbox" 
                  name="isActive"
                  [(ngModel)]="userFormData.isActive"
                >
                Active User
              </label>
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" [disabled]="userForm.invalid" class="btn btn-primary">
              {{ editingUser ? 'Update User' : 'Create User' }}
            </button>
            <button type="button" (click)="cancelForm()" class="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>

      <!-- Users Table -->
      <div class="table-card">
        <div class="table-header">
          <h3>Users List</h3>
          <div class="search-box">
            <input 
              type="text" 
              placeholder="Search users..." 
              [(ngModel)]="searchTerm"
              class="form-control"
            >
          </div>
        </div>

        <div class="table-container">
          <table class="users-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of filteredUsers" [class.inactive]="!user.isActive">
                <td>{{ user.username }}</td>
                <td>{{ user.email }}</td>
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
                <td class="actions">
                  <button (click)="editUser(user)" class="btn btn-sm btn-outline">Edit</button>
                  <button (click)="toggleUserStatus(user)" class="btn btn-sm btn-warning">
                    {{ user.isActive ? 'Deactivate' : 'Activate' }}
                  </button>
                  <button (click)="deleteUser(user)" class="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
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
    .user-management-container {
      min-height: 100vh;
      background-color: #f8f9fa;
    }

    .content-wrapper {
      padding: 2rem;
      max-width: 1200px;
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

    .form-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .form-card h3 {
      margin: 0 0 1.5rem 0;
      color: #007bff;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      margin-bottom: 0.5rem;
      font-weight: bold;
      color: #555;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }

    .form-control {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .table-card {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      overflow: hidden;
      margin-bottom: 2rem;
    }

    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid #dee2e6;
    }

    .table-header h3 {
      margin: 0;
      color: #343a40;
    }

    .search-box {
      width: 250px;
    }

    .table-container {
      overflow-x: auto;
    }

    .users-table {
      width: 100%;
      border-collapse: collapse;
    }

    .users-table th {
      background-color: #f8f9fa;
      padding: 1rem;
      text-align: left;
      font-weight: bold;
      color: #495057;
      border-bottom: 2px solid #dee2e6;
    }

    .users-table td {
      padding: 1rem;
      border-bottom: 1px solid #dee2e6;
    }

    .users-table tr:hover {
      background-color: #f8f9fa;
    }

    .users-table tr.inactive {
      opacity: 0.6;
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

    .actions {
      display: flex;
      gap: 0.5rem;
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

    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #545b62;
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

    .btn-warning {
      background-color: #ffc107;
      color: #212529;
    }

    .btn-warning:hover {
      background-color: #e0a800;
    }

    .btn-danger {
      background-color: #dc3545;
      color: white;
    }

    .btn-danger:hover {
      background-color: #c82333;
    }

    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }

    .btn:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }

    .error {
      color: #dc3545;
      font-size: 0.75rem;
      margin-top: 0.25rem;
    }

    .page-nav {
      text-align: center;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }

      .table-header {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
      }

      .search-box {
        width: 100%;
      }

      .actions {
        flex-direction: column;
      }
    }
  `]
})
export class UserManagementComponent implements OnInit {
  private userService = inject(UserService);
  private roleService = inject(RoleService);

  users: User[] = [];
  roles: Role[] = [];
  filteredUsers: User[] = [];
  searchTerm = '';
  showCreateForm = false;
  editingUser: User | null = null;

  userFormData: Partial<User> = {
    username: '',
    email: '',
    role: '',
    isActive: true
  };

  ngOnInit() {
    this.loadUsers();
    this.loadRoles();
  }

  loadUsers() {
    this.userService.users$.subscribe(users => {
      this.users = users;
      this.filterUsers();
    });
  }

  loadRoles() {
    this.roleService.roles$.subscribe(roles => {
      this.roles = roles.filter(role => role.isActive);
    });
  }

  filterUsers() {
    if (!this.searchTerm) {
      this.filteredUsers = this.users;
    } else {
      this.filteredUsers = this.users.filter(user =>
        user.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  submitUser() {
    if (this.editingUser) {
      // Update existing user
      this.userService.updateUser(this.editingUser.id, this.userFormData);
    } else {
      // Create new user
      this.userService.createUser(this.userFormData as Omit<User, 'id' | 'createdAt'>);
    }
    this.cancelForm();
  }

  editUser(user: User) {
    this.editingUser = user;
    this.userFormData = { ...user };
    this.showCreateForm = true;
  }

  deleteUser(user: User) {
    if (confirm(`Are you sure you want to delete user "${user.username}"?`)) {
      this.userService.deleteUser(user.id);
    }
  }

  toggleUserStatus(user: User) {
    this.userService.toggleUserStatus(user.id);
  }

  cancelForm() {
    this.showCreateForm = false;
    this.editingUser = null;
    this.userFormData = {
      username: '',
      email: '',
      role: '',
      isActive: true
    };
  }
}
