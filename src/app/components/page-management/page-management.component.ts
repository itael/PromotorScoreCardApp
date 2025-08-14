import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PageService, Page } from '../../services/page.service';
import { RoleService, Role } from '../../services/role.service';
import { NavigationComponent } from '../shared/navigation/navigation.component';

@Component({
  selector: 'app-page-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavigationComponent],
  template: `
    <div class="page-management-container">
      <app-navigation></app-navigation>
      
      <div class="content-wrapper">
        <header class="page-header">
          <h1>Page Management</h1>
          <button (click)="showCreateForm = !showCreateForm" class="btn btn-primary">
            {{ showCreateForm ? 'Cancel' : 'Add New Page' }}
          </button>
        </header>

      <!-- Create Page Form -->
      <div *ngIf="showCreateForm" class="form-card">
        <h3>{{ editingPage ? 'Edit Page' : 'Create New Page' }}</h3>
        <form (ngSubmit)="submitPage()" #pageForm="ngForm">
          <div class="form-row">
            <div class="form-group">
              <label for="title">Page Title:</label>
              <input 
                type="text" 
                id="title"
                name="title"
                [(ngModel)]="pageFormData.title" 
                required
                #title="ngModel"
                class="form-control"
                placeholder="Enter page title"
              >
              <div *ngIf="title.invalid && title.touched" class="error">
                Page title is required
              </div>
            </div>
            
            <div class="form-group">
              <label for="route">Route:</label>
              <input 
                type="text" 
                id="route"
                name="route"
                [(ngModel)]="pageFormData.route" 
                required
                #route="ngModel"
                class="form-control"
                placeholder="/example-route"
              >
              <div *ngIf="route.invalid && route.touched" class="error">
                Route is required
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="requiredRole">Required Role:</label>
              <select 
                id="requiredRole"
                name="requiredRole"
                [(ngModel)]="pageFormData.requiredRole" 
                required
                #requiredRole="ngModel"
                class="form-control"
              >
                <option value="">Select required role</option>
                <option *ngFor="let role of roles" [value]="role.name">{{ role.name | titlecase }}</option>
              </select>
              <div *ngIf="requiredRole.invalid && requiredRole.touched" class="error">
                Required role must be selected
              </div>
            </div>

            <div class="form-group">
              <label class="checkbox-label">
                <input 
                  type="checkbox" 
                  name="isActive"
                  [(ngModel)]="pageFormData.isActive"
                >
                Active Page
              </label>
            </div>
          </div>

          <div class="form-group">
            <label for="content">Content:</label>
            <textarea 
              id="content"
              name="content"
              [(ngModel)]="pageFormData.content" 
              required
              #content="ngModel"
              class="form-control textarea"
              rows="8"
              placeholder="Enter HTML content for the page"
            ></textarea>
            <div *ngIf="content.invalid && content.touched" class="error">
              Content is required
            </div>
            <small class="help-text">You can use HTML tags for formatting</small>
          </div>

          <div class="form-actions">
            <button type="submit" [disabled]="pageForm.invalid" class="btn btn-primary">
              {{ editingPage ? 'Update Page' : 'Create Page' }}
            </button>
            <button type="button" (click)="cancelForm()" class="btn btn-secondary">
              Cancel
            </button>
            <button type="button" (click)="previewContent()" class="btn btn-info">
              Preview Content
            </button>
          </div>
        </form>
      </div>

      <!-- Content Preview -->
      <div *ngIf="showPreview" class="preview-card">
        <h3>Content Preview</h3>
        <div class="preview-content" [innerHTML]="pageFormData.content"></div>
        <button (click)="showPreview = false" class="btn btn-secondary">Close Preview</button>
      </div>

      <!-- Pages Table -->
      <div class="table-card">
        <div class="table-header">
          <h3>Pages List</h3>
          <div class="search-box">
            <input 
              type="text" 
              placeholder="Search pages..." 
              [(ngModel)]="searchTerm"
              (ngModelChange)="filterPages()"
              class="form-control"
            >
          </div>
        </div>

        <div class="table-container">
          <table class="pages-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Route</th>
                <th>Required Role</th>
                <th>Status</th>
                <th>Created</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let page of filteredPages" [class.inactive]="!page.isActive">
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
                <td>{{ page.createdAt | date:'shortDate' }}</td>
                <td>{{ page.updatedAt | date:'shortDate' }}</td>
                <td class="actions">
                  <button (click)="editPage(page)" class="btn btn-sm btn-outline">Edit</button>
                  <button (click)="togglePageStatus(page)" class="btn btn-sm btn-warning">
                    {{ page.isActive ? 'Deactivate' : 'Activate' }}
                  </button>
                  <button (click)="viewPage(page)" class="btn btn-sm btn-info">View</button>
                  <button 
                    (click)="deletePage(page)" 
                    class="btn btn-sm btn-danger"
                    [disabled]="isSystemPage(page.route)"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Page Content Modal -->
      <div *ngIf="viewingPage" class="modal-overlay" (click)="closePageView()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>{{ viewingPage.title }}</h3>
            <button (click)="closePageView()" class="btn btn-sm btn-outline">×</button>
          </div>
          <div class="modal-body">
            <div class="page-info">
              <p><strong>Route:</strong> <code>{{ viewingPage.route }}</code></p>
              <p><strong>Required Role:</strong> 
                <span class="role-badge" [class]="'role-' + viewingPage.requiredRole">
                  {{ viewingPage.requiredRole | titlecase }}
                </span>
              </p>
            </div>
            <div class="page-content" [innerHTML]="viewingPage.content"></div>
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
    .page-management-container {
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

    .form-card, .preview-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .form-card h3, .preview-card h3 {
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
      font-weight: normal;
    }

    .form-control {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }

    .textarea {
      resize: vertical;
      min-height: 120px;
      font-family: 'Courier New', monospace;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }

    .help-text {
      color: #6c757d;
      font-size: 0.75rem;
      margin-top: 0.25rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .preview-content {
      border: 1px solid #dee2e6;
      padding: 1rem;
      background-color: #f8f9fa;
      border-radius: 4px;
      margin-bottom: 1rem;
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

    .pages-table {
      width: 100%;
      border-collapse: collapse;
    }

    .pages-table th {
      background-color: #f8f9fa;
      padding: 1rem;
      text-align: left;
      font-weight: bold;
      color: #495057;
      border-bottom: 2px solid #dee2e6;
    }

    .pages-table td {
      padding: 1rem;
      border-bottom: 1px solid #dee2e6;
      vertical-align: top;
    }

    .pages-table tr:hover {
      background-color: #f8f9fa;
    }

    .pages-table tr.inactive {
      opacity: 0.6;
    }

    .pages-table code {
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

    .actions {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      border-radius: 8px;
      max-width: 800px;
      max-height: 80vh;
      width: 90%;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }

    .modal-header {
      padding: 1rem 1.5rem;
      border-bottom: 1px solid #dee2e6;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #f8f9fa;
    }

    .modal-header h3 {
      margin: 0;
      color: #343a40;
    }

    .modal-body {
      padding: 1.5rem;
      overflow-y: auto;
      max-height: calc(80vh - 120px);
    }

    .page-info {
      background-color: #f8f9fa;
      padding: 1rem;
      border-radius: 4px;
      margin-bottom: 1rem;
    }

    .page-info p {
      margin: 0.5rem 0;
    }

    .page-content {
      border: 1px solid #dee2e6;
      padding: 1rem;
      background-color: white;
      border-radius: 4px;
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

    .btn-info {
      background-color: #17a2b8;
      color: white;
    }

    .btn-info:hover {
      background-color: #138496;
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

      .actions {
        flex-direction: column;
      }

      .modal-content {
        width: 95%;
        max-height: 90vh;
      }
    }
  `]
})
export class PageManagementComponent implements OnInit {
  private pageService = inject(PageService);
  private roleService = inject(RoleService);

  pages: Page[] = [];
  roles: Role[] = [];
  filteredPages: Page[] = [];
  searchTerm = '';
  showCreateForm = false;
  showPreview = false;
  editingPage: Page | null = null;
  viewingPage: Page | null = null;

  pageFormData: Partial<Page> = {
    title: '',
    content: '',
    route: '',
    requiredRole: '',
    isActive: true
  };

  systemPages = ['/dashboard', '/login'];

  ngOnInit() {
    this.loadPages();
    this.loadRoles();
  }

  loadPages() {
    this.pageService.pages$.subscribe(pages => {
      this.pages = pages;
      this.filterPages();
    });
  }

  loadRoles() {
    this.roleService.roles$.subscribe(roles => {
      this.roles = roles.filter(role => role.isActive);
    });
  }

  filterPages() {
    if (!this.searchTerm) {
      this.filteredPages = this.pages;
    } else {
      this.filteredPages = this.pages.filter(page =>
        page.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        page.route.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        page.requiredRole.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  submitPage() {
    if (this.editingPage) {
      // Update existing page
      this.pageService.updatePage(this.editingPage.id, this.pageFormData);
    } else {
      // Create new page
      this.pageService.createPage(this.pageFormData as Omit<Page, 'id' | 'createdAt' | 'updatedAt'>);
    }
    this.cancelForm();
  }

  editPage(page: Page) {
    this.editingPage = page;
    this.pageFormData = { ...page };
    this.showCreateForm = true;
  }

  deletePage(page: Page) {
    if (this.isSystemPage(page.route)) {
      alert('System pages cannot be deleted.');
      return;
    }

    if (confirm(`Are you sure you want to delete page "${page.title}"?`)) {
      this.pageService.deletePage(page.id);
    }
  }

  togglePageStatus(page: Page) {
    this.pageService.togglePageStatus(page.id);
  }

  viewPage(page: Page) {
    this.viewingPage = page;
  }

  closePageView() {
    this.viewingPage = null;
  }

  previewContent() {
    this.showPreview = true;
  }

  isSystemPage(route: string): boolean {
    return this.systemPages.includes(route);
  }

  cancelForm() {
    this.showCreateForm = false;
    this.showPreview = false;
    this.editingPage = null;
    this.pageFormData = {
      title: '',
      content: '',
      route: '',
      requiredRole: '',
      isActive: true
    };
  }
}
