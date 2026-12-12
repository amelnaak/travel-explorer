import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  errorMessage = signal('');

  constructor(private router: Router) {}

  async login() {
    this.errorMessage.set('');

    try {
      await signInWithEmailAndPassword(auth, this.email, this.password);
      this.router.navigate(['/destinations']);
    } catch (error) {
      this.errorMessage.set('Invalid email or password.');
    }
  }
}