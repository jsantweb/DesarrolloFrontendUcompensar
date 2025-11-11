import { Injectable, signal } from '@angular/core';
import { User } from '../interfaces/user';

const USER = 'user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<User | undefined | null>(undefined);

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const user = localStorage.getItem(USER);
      if (user) {
        this.currentUser.set(JSON.parse(user));
      } else {
        this.currentUser.set(null);
      }
    }
  }

  login(email: string, password: string):boolean {
    // Replace with your actual login logic
    if (email === 'test@test.com' && password === 'password') {
      const user: User = { name: 'Test User', email };
      localStorage.setItem(USER, JSON.stringify(user));
      this.currentUser.set(user);
      
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(USER);
    this.currentUser.set(null);
  }
}
