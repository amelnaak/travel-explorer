import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import {
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';

import { auth } from '../../firebase';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  name = '';
  email = '';
  password = '';

  errorMessage = signal('');
  successMessage = signal('');

  constructor(private router: Router) {}

  async register() {

    console.log('1 - Register function started');

    this.errorMessage.set('');
    this.successMessage.set('');

    try {

      console.log('2 - Creating Firebase account');

      const credential = await createUserWithEmailAndPassword(
        auth,
        this.email.trim(),
        this.password
      );

      console.log('3 - Account created:', credential.user.uid);

      await updateProfile(credential.user, {
        displayName: this.name
      });

      this.successMessage.set('Account created successfully!');

      console.log('4 - Registration successful');

      await this.router.navigate(['/destinations']);

    } catch (error: any) {

      console.error('Firebase registration error:', error);

            this.errorMessage.set(this.getErrorMessage(error.code));

    }
  }

    private getErrorMessage(code: string): string {
    switch (code) {
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/email-already-in-use':
        return 'An account already exists with this email.';
      case 'auth/weak-password':
        return 'The password must be at least 6 characters long.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection.';
      default:
        return 'Something went wrong. Please try again.';
    }
  }
}