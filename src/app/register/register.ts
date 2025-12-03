import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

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
  error = '';

  constructor(private router: Router) {}

  registerUser() {
    if (!this.name || !this.email || !this.password) {
      this.error = 'All fields are required!';
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    const userExists = existingUsers.find((user: any) => user.email === this.email);
    if (userExists) {
      this.error = 'User already registered with this email.';
      return;
    }

    existingUsers.push({ name: this.name, email: this.email, password: this.password });
    localStorage.setItem('users', JSON.stringify(existingUsers));
    alert('Registration successful! Redirecting to login...');
    this.router.navigate(['/login']);
  }
}
