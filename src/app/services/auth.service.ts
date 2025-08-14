import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.loadCurrentUser();
  }

  private loadCurrentUser(): void {
    if (!this.isBrowser) return;
    
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      const user = JSON.parse(userData);
      this.currentUserSubject.next(user);
    }
  }

  login(credentials: LoginCredentials): boolean {
    if (!this.isBrowser) return false;
    
    const users = this.getUsers();
    const user = users.find(u => 
      u.username === credentials.username && 
      u.isActive
    );

    if (user) {
      // In a real app, you'd verify the password against a hashed version
      // For demo purposes, we'll accept any password for existing users
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.currentUserSubject.next(user);
      return true;
    }
    return false;
  }

  logout(): void {
    if (!this.isBrowser) return;
    
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  hasRole(role: string): boolean {
    const currentUser = this.getCurrentUser();
    return currentUser?.role === role || currentUser?.role === 'admin';
  }

  private getUsers(): User[] {
    if (!this.isBrowser) {
      // Return default users when not in browser (SSR)
      return [
        {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          role: 'admin',
          isActive: true,
          createdAt: new Date()
        }
      ];
    }
    
    const usersData = localStorage.getItem('users');
    if (!usersData) {
      // Initialize with default admin user
      const defaultUsers: User[] = [
        {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          role: 'admin',
          isActive: true,
          createdAt: new Date()
        }
      ];
      this.saveUsers(defaultUsers);
      return defaultUsers;
    }
    return JSON.parse(usersData);
  }

  private saveUsers(users: User[]): void {
    if (!this.isBrowser) return;
    
    localStorage.setItem('users', JSON.stringify(users));
  }
}
