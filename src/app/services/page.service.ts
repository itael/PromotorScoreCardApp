import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

export interface Page {
  id: string;
  title: string;
  content: string;
  route: string;
  requiredRole: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  
  private pagesSubject = new BehaviorSubject<Page[]>([]);
  public pages$ = this.pagesSubject.asObservable();

  constructor() {
    this.loadPages();
  }

  private loadPages(): void {
    const pages = this.getPages();
    this.pagesSubject.next(pages);
  }

  getPages(): Page[] {
    if (!this.isBrowser) {
      // Return default pages when not in browser (SSR)
      return [
        {
          id: '1',
          title: 'Dashboard',
          content: '<h2>Welcome to the Dashboard</h2><p>This is the main dashboard accessible to all users.</p>',
          route: '/dashboard',
          requiredRole: 'user',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '2',
          title: 'User Management',
          content: '<h2>User Management</h2><p>This page allows administrators to manage users.</p>',
          route: '/users',
          requiredRole: 'admin',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '3',
          title: 'Role Management',
          content: '<h2>Role Management</h2><p>This page allows administrators to manage roles and permissions.</p>',
          route: '/roles',
          requiredRole: 'admin',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '4',
          title: 'Reports',
          content: '<h2>Reports</h2><p>This page shows various reports for managers and administrators.</p>',
          route: '/reports',
          requiredRole: 'manager',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
    }
    
    const pagesData = localStorage.getItem('pages');
    if (!pagesData) {
      const defaultPages: Page[] = [
        {
          id: '1',
          title: 'Dashboard',
          content: '<h2>Welcome to the Dashboard</h2><p>This is the main dashboard accessible to all users.</p>',
          route: '/dashboard',
          requiredRole: 'user',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '2',
          title: 'User Management',
          content: '<h2>User Management</h2><p>This page allows administrators to manage users.</p>',
          route: '/users',
          requiredRole: 'admin',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '3',
          title: 'Role Management',
          content: '<h2>Role Management</h2><p>This page allows administrators to manage roles and permissions.</p>',
          route: '/roles',
          requiredRole: 'admin',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '4',
          title: 'Reports',
          content: '<h2>Reports</h2><p>This page shows various reports for managers and administrators.</p>',
          route: '/reports',
          requiredRole: 'manager',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
      this.savePages(defaultPages);
      return defaultPages;
    }
    return JSON.parse(pagesData);
  }

  getPageById(id: string): Page | undefined {
    const pages = this.getPages();
    return pages.find(page => page.id === id);
  }

  getPageByRoute(route: string): Page | undefined {
    const pages = this.getPages();
    return pages.find(page => page.route === route);
  }

  getAccessiblePages(userRole: string): Page[] {
    const pages = this.getPages();
    const roleHierarchy = this.getRoleHierarchy();
    const userRoleLevel = roleHierarchy[userRole] || 0;

    return pages.filter(page => {
      const pageRoleLevel = roleHierarchy[page.requiredRole] || 0;
      return page.isActive && userRoleLevel >= pageRoleLevel;
    });
  }

  createPage(pageData: Omit<Page, 'id' | 'createdAt' | 'updatedAt'>): Page {
    const pages = this.getPages();
    const newPage: Page = {
      ...pageData,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    pages.push(newPage);
    this.savePages(pages);
    this.pagesSubject.next(pages);
    return newPage;
  }

  updatePage(id: string, pageData: Partial<Page>): Page | null {
    const pages = this.getPages();
    const pageIndex = pages.findIndex(page => page.id === id);
    
    if (pageIndex === -1) {
      return null;
    }

    pages[pageIndex] = { 
      ...pages[pageIndex], 
      ...pageData,
      updatedAt: new Date()
    };
    this.savePages(pages);
    this.pagesSubject.next(pages);
    return pages[pageIndex];
  }

  deletePage(id: string): boolean {
    const pages = this.getPages();
    const pageIndex = pages.findIndex(page => page.id === id);
    
    if (pageIndex === -1) {
      return false;
    }

    pages.splice(pageIndex, 1);
    this.savePages(pages);
    this.pagesSubject.next(pages);
    return true;
  }

  togglePageStatus(id: string): boolean {
    const pages = this.getPages();
    const page = pages.find(p => p.id === id);
    
    if (page) {
      page.isActive = !page.isActive;
      page.updatedAt = new Date();
      this.savePages(pages);
      this.pagesSubject.next(pages);
      return true;
    }
    return false;
  }

  private getRoleHierarchy(): { [key: string]: number } {
    return {
      'user': 1,
      'manager': 2,
      'admin': 3
    };
  }

  private savePages(pages: Page[]): void {
    if (this.isBrowser) {
      localStorage.setItem('pages', JSON.stringify(pages));
    }
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
