
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  Router
} from '@angular/router';

import {
  onAuthStateChanged,
  signOut,
  User
} from 'firebase/auth';

import { auth } from './firebase';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  currentUser: User | null = null;

  constructor(private router: Router) {

    onAuthStateChanged(auth, (user) => {
      this.currentUser = user;
    });

  }

  async logout() {
    try {
      await signOut(auth);
      this.currentUser = null;
      await this.router.navigate(['/']);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }
}
