import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './feedback.html',
  styleUrls: ['./feedback.css']
})
export class Feedback {
  name = '';
  email = '';
  feedback = '';

  constructor(private router: Router) {}

  submitFeedback() {
    if (this.name && this.email && this.feedback) {
      alert('Thank you for your feedback!');
      this.name = '';
      this.email = '';
      this.feedback = '';
      this.router.navigate(['']); // Redirect to index
    } else {
      alert('Please fill all fields.');
    }
  }

  goBack() {
    this.router.navigate(['']); // Redirect to index
  }
}
