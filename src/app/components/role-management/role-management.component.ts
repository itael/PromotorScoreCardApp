import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { RoleService, Role } from '../../services/role.service';
import { NavigationComponent } from '../shared/navigation/navigation.component';

@Component({
  selector: 'app-role-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavigationComponent],
  template: `
    <div class="role-management-container">
      <app-navigation></app-navigation>
      
      <div class="content-wrapper">
        <header class="page-header">
          <h1>Role Management</h1>
          <button (click)="showCreateForm = !showCreateForm" class="btn btn-primary">
            {{ showCreateForm ? 'Cancel' : 'Add New Role' }}
          </button>
        </header>

      <!-- Create Role Form -->
      <div *ngIf="showCreateForm" class="form-card">
        <h3>{{ editingRole ? 'Edit Role' : 'Create New Role' }}</h3>
        <form (ngSubmit)="submitRole()" #roleForm="ngForm">
          <div class="form-row">
            <div class="form-group">
              <label for="name">Role Name:</label>
              <input 
                type="text" 
                id="name"
                name="name"
                [(ngModel)]="roleFormData.name" 
                required
                #name="ngModel"
                class="form-control"
                placeholder="e.g., editor, viewer"
              >
              <div *ngIf="name.invalid && name.touched" class="error">
                Role name is required
              </div>
            </div>
            
            <div class="form-group">
              <label for="description">Description:</label>
              <input 
                type="text" 
                id="description"
                name="description"
                [(ngModel)]="roleFormData.description" 
                required
                #description="ngModel"
                class="form-control"
                placeholder="Brief description of the role"
              >
              <div *ngIf="description.invalid && description.touched" class="error">
                Description is required
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="checkbox-label">
              <input 
                type="checkbox" 
                name="isActive"
                [(ngModel)]="roleFormData.isActive"
              >
              Active Role
            </label>
          </div>

          <div class="permissions-section">
            <h4>Permissions</h4>
            <div class="permissions-grid">
              <div *ngFor="let permission of availablePermissions" class="permission-item">
                <label class="checkbox-label">
                  <input 
                    type="checkbox" 
                    [checked]="isPermissionSelected(permission)"
                    (change)="togglePermission(permission, $event)"
                  >
                  {{ permission }}
                </label>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" [disabled]="roleForm.invalid" class="btn btn-primary">
              {{ editingRole ? 'Update Role' : 'Create Role' }}
            </button>
            <button type="button" (click)="cancelForm()" class="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>

      <!-- Roles Table -->
      <div class="table-card">
        <div class="table-header">
          <h3>Roles List</h3>
          <div class="search-box">
            <input 
              type="text" 
              placeholder="Search roles..." 
              [(ngModel)]="searchTerm"
              (ngModelChange)="filterRoles()"
              class="form-control"
            >
          </div>
        </div>

        <div class="table-container">
          <table class="roles-table">
            <thead>
              <tr>
                <th>Role Name</th>
                <th>Description</th>
                <th>Permissions</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let role of filteredRoles" [class.inactive]="!role.isActive">
                <td>
                  <span class="role-badge" [class]="'role-' + role.name">
                    {{ role.name | titlecase }}
                  </span>
                </td>
                <td>{{ role.description }}</td>
                <td>
                  <div class="permissions-list">
                    <span *ngFor="let permission of role.permissions" class="permission-badge">
                      {{ permission }}
                    </span>
                  </div>
                </td>
                <td>
                  <span class="status-badge" [class]="role.isActive ? 'active' : 'inactive'">
                    {{ role.isActive ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <td>{{ role.createdAt | date:'shortDate' }}</td>
                <td class="actions">
                  <button (click)="editRole(role)" class="btn btn-sm btn-outline">Edit</button>
                  <button 
                    (click)="toggleRoleStatus(role)" 
                    class="btn btn-sm btn-warning"
                    [disabled]="isSystemRole(role.name)"
                  >
                    {{ role.isActive ? 'Deactivate' : 'Activate' }}
                  </button>
                  <button 
                    (click)="deleteRole(role)" 
                    class="btn btn-sm btn-danger"
                    [disabled]="isSystemRole(role.name)"
                  >
                    Delete
                  </button>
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
    .role-management-container {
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
      margin-bottom: 0.5rem;
      font-weight: normal;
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

    .permissions-section {
      margin: 1.5rem 0;
      padding: 1rem;
      background-color: #f8f9fa;
      border-radius: 6px;
    }

    .permissions-section h4 {
      margin: 0 0 1rem 0;
      color: #495057;
    }

    .permissions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 0.5rem;
    }

    .permission-item {
      padding: 0.25rem;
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

    .roles-table {
      width: 100%;
      border-collapse: collapse;
    }

    .roles-table th {
      background-color: #f8f9fa;
      padding: 1rem;
      text-align: left;
      font-weight: bold;
      color: #495057;
      border-bottom: 2px solid #dee2e6;
    }

    .roles-table td {
      padding: 1rem;
      border-bottom: 1px solid #dee2e6;
      vertical-align: top;
    }

    .roles-table tr:hover {
      background-color: #f8f9fa;
    }

    .roles-table tr.inactive {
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

    .permissions-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
    }

    .permission-badge {
      background-color: #e9ecef;
      color: #495057;
      padding: 0.125rem 0.375rem;
      border-radius: 8px;
      font-size: 0.675rem;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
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

    .btn-warning:hover:not(:disabled) {
      background-color: #e0a800;
    }

    .btn-danger {
      background-color: #dc3545;
      color: white;
    }

    .btn-danger:hover:not(:disabled) {
      background-color: #c82333;
    }

    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }

    .btn:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
      opacity: 0.6;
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

      .permissions-grid {
        grid-template-columns: 1fr;
      }

      .actions {
        flex-direction: column;
      }
    }
  `]
})
export class RoleManagementComponent implements OnInit {
  private roleService = inject(RoleService);

  roles: Role[] = [];
  filteredRoles: Role[] = [];
  searchTerm = '';
  showCreateForm = false;
  editingRole: Role | null = null;

  roleFormData: Partial<Role> = {
    name: '',
    description: '',
    permissions: [],
    isActive: true
  };

  availablePermissions = [
    'users.create',
    'users.read', 
    'users.update',
    'users.delete',
    'roles.create',
    'roles.read',
    'roles.update', 
    'roles.delete',
    'pages.create',
    'pages.read',
    'pages.update',
    'pages.delete'
  ];

  systemRoles = ['admin', 'manager', 'user'];

  ngOnInit() {
    this.loadRoles();
  }

  loadRoles() {
    this.roleService.roles$.subscribe(roles => {
      this.roles = roles;
      this.filterRoles();
    });
  }

  filterRoles() {
    if (!this.searchTerm) {
      this.filteredRoles = this.roles;
    } else {
      this.filteredRoles = this.roles.filter(role =>
        role.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        role.description.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  submitRole() {
    if (this.editingRole) {
      // Update existing role
      this.roleService.updateRole(this.editingRole.id, this.roleFormData);
    } else {
      // Create new role
      this.roleService.createRole(this.roleFormData as Omit<Role, 'id' | 'createdAt'>);
    }
    this.cancelForm();
  }

  editRole(role: Role) {
    this.editingRole = role;
    this.roleFormData = { ...role, permissions: [...role.permissions] };
    this.showCreateForm = true;
  }

  deleteRole(role: Role) {
    if (this.isSystemRole(role.name)) {
      alert('System roles cannot be deleted.');
      return;
    }

    if (confirm(`Are you sure you want to delete role "${role.name}"?`)) {
      this.roleService.deleteRole(role.id);
    }
  }

  toggleRoleStatus(role: Role) {
    if (this.isSystemRole(role.name)) {
      alert('System roles cannot be deactivated.');
      return;
    }

    this.roleService.updateRole(role.id, { isActive: !role.isActive });
  }

  isSystemRole(roleName: string): boolean {
    return this.systemRoles.includes(roleName);
  }

  isPermissionSelected(permission: string): boolean {
    return this.roleFormData.permissions?.includes(permission) || false;
  }

  togglePermission(permission: string, event: any) {
    if (!this.roleFormData.permissions) {
      this.roleFormData.permissions = [];
    }

    if (event.target.checked) {
      this.roleFormData.permissions.push(permission);
    } else {
      const index = this.roleFormData.permissions.indexOf(permission);
      if (index > -1) {
        this.roleFormData.permissions.splice(index, 1);
      }
    }
  }

  cancelForm() {
    this.showCreateForm = false;
    this.editingRole = null;
    this.roleFormData = {
      name: '',
      description: '',
      permissions: [],
      isActive: true
    };
  }
}
