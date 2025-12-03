import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  name = '';
  email = '';
  message = '';

  constructor(private router: Router) {}

  submitForm() {
    if (this.name && this.email && this.message) {
      alert('✅ Message sent successfully!');
      this.name = '';
      this.email = '';
      this.message = '';
      this.router.navigate(['']); // ✅ Correct path
    } else {
      alert('⚠️ Please fill all fields.');
    }
  }

  goBack() {
    this.router.navigate(['']); // ✅ Correct path
  }
}
