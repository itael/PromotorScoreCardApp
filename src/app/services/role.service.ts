import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  isActive: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  
  private rolesSubject = new BehaviorSubject<Role[]>([]);
  public roles$ = this.rolesSubject.asObservable();

  constructor() {
    this.loadRoles();
  }

  private loadRoles(): void {
    const roles = this.getRoles();
    this.rolesSubject.next(roles);
  }

  getRoles(): Role[] {
    if (!this.isBrowser) {
      // Return default roles when not in browser (SSR)
      return [
        {
          id: '1',
          name: 'admin',
          description: 'Full system access',
          permissions: ['users.create', 'users.read', 'users.update', 'users.delete', 'roles.create', 'roles.read', 'roles.update', 'roles.delete', 'pages.create', 'pages.read', 'pages.update', 'pages.delete'],
          isActive: true,
          createdAt: new Date()
        },
        {
          id: '2',
          name: 'manager',
          description: 'Management level access',
          permissions: ['users.read', 'users.update', 'roles.read', 'pages.read', 'pages.update'],
          isActive: true,
          createdAt: new Date()
        },
        {
          id: '3',
          name: 'user',
          description: 'Standard user access',
          permissions: ['pages.read'],
          isActive: true,
          createdAt: new Date()
        }
      ];
    }
    
    const rolesData = localStorage.getItem('roles');
    if (!rolesData) {
      const defaultRoles: Role[] = [
        {
          id: '1',
          name: 'admin',
          description: 'Full system access',
          permissions: ['users.create', 'users.read', 'users.update', 'users.delete', 'roles.create', 'roles.read', 'roles.update', 'roles.delete', 'pages.create', 'pages.read', 'pages.update', 'pages.delete'],
          isActive: true,
          createdAt: new Date()
        },
        {
          id: '2',
          name: 'manager',
          description: 'Management level access',
          permissions: ['users.read', 'users.update', 'roles.read', 'pages.read', 'pages.update'],
          isActive: true,
          createdAt: new Date()
        },
        {
          id: '3',
          name: 'user',
          description: 'Standard user access',
          permissions: ['pages.read'],
          isActive: true,
          createdAt: new Date()
        }
      ];
      this.saveRoles(defaultRoles);
      return defaultRoles;
    }
    return JSON.parse(rolesData);
  }

  getRoleById(id: string): Role | undefined {
    const roles = this.getRoles();
    return roles.find(role => role.id === id);
  }

  getRoleByName(name: string): Role | undefined {
    const roles = this.getRoles();
    return roles.find(role => role.name === name);
  }

  createRole(roleData: Omit<Role, 'id' | 'createdAt'>): Role {
    const roles = this.getRoles();
    const newRole: Role = {
      ...roleData,
      id: this.generateId(),
      createdAt: new Date()
    };
    roles.push(newRole);
    this.saveRoles(roles);
    this.rolesSubject.next(roles);
    return newRole;
  }

  updateRole(id: string, roleData: Partial<Role>): Role | null {
    const roles = this.getRoles();
    const roleIndex = roles.findIndex(role => role.id === id);
    
    if (roleIndex === -1) {
      return null;
    }

    roles[roleIndex] = { ...roles[roleIndex], ...roleData };
    this.saveRoles(roles);
    this.rolesSubject.next(roles);
    return roles[roleIndex];
  }

  deleteRole(id: string): boolean {
    const roles = this.getRoles();
    const roleIndex = roles.findIndex(role => role.id === id);
    
    if (roleIndex === -1) {
      return false;
    }

    roles.splice(roleIndex, 1);
    this.saveRoles(roles);
    this.rolesSubject.next(roles);
    return true;
  }

  hasPermission(roleName: string, permission: string): boolean {
    const role = this.getRoleByName(roleName);
    return role?.permissions.includes(permission) || roleName === 'admin';
  }

  private saveRoles(roles: Role[]): void {
    if (this.isBrowser) {
      localStorage.setItem('roles', JSON.stringify(roles));
    }
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
