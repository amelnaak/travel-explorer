
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';

import { auth } from '../../firebase';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  name = '';
  email = '';
  password = '';

  errorMessage = '';
  successMessage = '';

  constructor(private router: Router) {}

  async register() {

    console.log('1 - Register function started');

    this.errorMessage = '';
    this.successMessage = '';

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

      this.successMessage = 'Account created successfully!';

      console.log('4 - Registration successful');

      await this.router.navigate(['/destinations']);

    } catch (error: any) {

      console.error('Firebase registration error:', error);

      this.errorMessage = error.message;

    }
  }
}
