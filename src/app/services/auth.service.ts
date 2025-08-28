import { Injectable } from '@angular/core';
import { SignupRequest } from '../models/signup-request.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usersKey = 'users';
  private requestKey = 'signupRequests';

  private admin: User = {
    id: 0,
    name: 'Admin',
    email: 'Kartik@gmail.com',
    phone: '0000000000',
    password: 'KK@123',
    role: 'ADMIN'
  };


  login(email: string, password: string): User | null {
    if (email === this.admin.email && password === this.admin.password) {
      localStorage.setItem('currentUser', JSON.stringify(this.admin));
      return this.admin;
    }

    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]') as User[];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    }

    return null;
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  getUserRole(): string | null {
    return this.getCurrentUser()?.role || null;
  }

submitSignupRequest(req: SignupRequest): boolean {
  const requests = JSON.parse(localStorage.getItem(this.requestKey) || '[]') as SignupRequest[];
  const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]') as User[];

  const emailExistsInRequests = requests.some(r => r.email.toLowerCase() === req.email.toLowerCase());
  const emailExistsInUsers = users.some(u => u.email.toLowerCase() === req.email.toLowerCase());
  const isAdminEmail = this.admin.email.toLowerCase() === req.email.toLowerCase();

  if (emailExistsInRequests || emailExistsInUsers || isAdminEmail) {
    return false; 
  }

  req.id = Date.now();
  requests.push(req);
  localStorage.setItem(this.requestKey, JSON.stringify(requests));
  return true; 
}

  getSignupRequests(): SignupRequest[] {
    return JSON.parse(localStorage.getItem(this.requestKey) || '[]');
  }

  approveRequest(id: number) {
    const requests = this.getSignupRequests();
    const req = requests.find(r => r.id === id);
    if (!req) return;

    const newUser: User = {
      id: Date.now(),
      name: req.name,
      email: req.email,
      phone: req.phone,
      password: req.password,
      role: req.role
    };

    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    users.push(newUser);
    localStorage.setItem(this.usersKey, JSON.stringify(users));

    const updatedRequests = requests.filter(r => r.id !== id);
    localStorage.setItem(this.requestKey, JSON.stringify(updatedRequests));
  }

  rejectRequest(id: number) {
    const requests = this.getSignupRequests();
    const updated = requests.filter(r => r.id !== id);
    localStorage.setItem(this.requestKey, JSON.stringify(updated));
  }
  getAllUsers(): User[] {
  return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
}

deleteUser(id: number): void {
  const users = this.getAllUsers();
  const updatedUsers = users.filter(user => user.id !== id);
  localStorage.setItem(this.usersKey, JSON.stringify(updatedUsers));
}
}
