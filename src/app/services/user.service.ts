import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { User } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$ = this.usersSubject.asObservable();
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.loadUsers();
  }

  private loadUsers(): void {
    const users = this.getUsers();
    this.usersSubject.next(users);
  }

  getUsers(): User[] {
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
        },
        {
          id: '2',
          username: 'manager',
          email: 'manager@example.com',
          role: 'manager',
          isActive: true,
          createdAt: new Date()
        },
        {
          id: '3',
          username: 'user',
          email: 'user@example.com',
          role: 'user',
          isActive: true,
          createdAt: new Date()
        }
      ];
    }
    
    const usersData = localStorage.getItem('users');
    if (!usersData) {
      const defaultUsers: User[] = [
        {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          role: 'admin',
          isActive: true,
          createdAt: new Date()
        },
        {
          id: '2',
          username: 'manager',
          email: 'manager@example.com',
          role: 'manager',
          isActive: true,
          createdAt: new Date()
        },
        {
          id: '3',
          username: 'user',
          email: 'user@example.com',
          role: 'user',
          isActive: true,
          createdAt: new Date()
        }
      ];
      this.saveUsers(defaultUsers);
      return defaultUsers;
    }
    return JSON.parse(usersData);
  }

  getUserById(id: string): User | undefined {
    const users = this.getUsers();
    return users.find(user => user.id === id);
  }

  createUser(userData: Omit<User, 'id' | 'createdAt'>): User {
    const users = this.getUsers();
    const newUser: User = {
      ...userData,
      id: this.generateId(),
      createdAt: new Date()
    };
    users.push(newUser);
    this.saveUsers(users);
    this.usersSubject.next(users);
    return newUser;
  }

  updateUser(id: string, userData: Partial<User>): User | null {
    const users = this.getUsers();
    const userIndex = users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      return null;
    }

    users[userIndex] = { ...users[userIndex], ...userData };
    this.saveUsers(users);
    this.usersSubject.next(users);
    return users[userIndex];
  }

  deleteUser(id: string): boolean {
    const users = this.getUsers();
    const userIndex = users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      return false;
    }

    users.splice(userIndex, 1);
    this.saveUsers(users);
    this.usersSubject.next(users);
    return true;
  }

  toggleUserStatus(id: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.id === id);
    
    if (user) {
      user.isActive = !user.isActive;
      this.saveUsers(users);
      this.usersSubject.next(users);
      return true;
    }
    return false;
  }

  private saveUsers(users: User[]): void {
    if (this.isBrowser) {
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
