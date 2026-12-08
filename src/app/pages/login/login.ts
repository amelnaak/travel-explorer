
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  async login() {
    this.errorMessage = '';

    try {
      await signInWithEmailAndPassword(
        auth,
        this.email,
        this.password
      );

      this.router.navigate(['/destinations']);

    } catch (error) {
      this.errorMessage = 'Invalid email or password.';
    }
  }
}
