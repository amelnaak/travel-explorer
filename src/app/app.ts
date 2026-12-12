import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from './firebase';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, MatToolbarModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentUser = signal<User | null>(null);

  constructor(private router: Router) {
    onAuthStateChanged(auth, (user) => {
      this.currentUser.set(user);
    });
  }

  async logout() {
    try {
      await signOut(auth);
      await this.router.navigate(['/']);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }
}