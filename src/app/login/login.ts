import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email: string = '';
  password: string = '';
  message: string = '';

  constructor(private router: Router) {}

  onLogin() {
    if (this.email === 'admin@gmail.com' && this.password === 'admin123') {
      localStorage.setItem('adminLoggedIn', 'true');
      this.router.navigate(['/dashboard']);
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const validUser = users.find((u: any) =>
      u.email.toLowerCase() === this.email.toLowerCase() &&
      u.password === this.password
    );

    if (validUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(validUser));
      this.router.navigate(['/dashboard']);
    } else {
      const emailExists = users.find((u: any) => u.email.toLowerCase() === this.email.toLowerCase());
      this.message = emailExists ? 'Incorrect password!' : 'User not registered!';
    }
  }
}
