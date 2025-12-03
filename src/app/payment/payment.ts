import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class Payment {
  date = '';
  time = '';
  location = '';
  locations = ['RR nagar', 'BT nagar', 'Pinnya', 'Jayanagar'];
  isAvailable = false;
  message = '';
  paymentMode = 'credit';
  cardNumber = '';
  cvv = '';
  upiId = '';
  price = 500;
  showPopup = false;

  timeSlots = [
    '7:00 AM - 8:00 AM', '8:00 AM - 9:00 AM', '9:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM', '11:00 AM - 12:00 PM', '12:00 PM - 1:00 PM',
    '1:00 PM - 2:00 PM', '2:00 PM - 3:00 PM', '3:00 PM - 4:00 PM',
    '4:00 PM - 5:00 PM', '5:00 PM - 6:00 PM', '6:00 PM - 7:00 PM',
    '7:00 PM - 8:00 PM', '8:00 PM - 9:00 PM', '9:00 PM - 10:00 PM',
    '10:00 PM - 11:00 PM'
  ];

  constructor(private router: Router) {}

  checkAvailability() {
    const key = `booking-${this.date}-${this.time}-${this.location}`;
    this.isAvailable = !localStorage.getItem(key);
    this.message = this.isAvailable ? ' Slot available!' : 'Slot not available!';
  }

  bookSlot() {
    if (!this.date || !this.time || !this.location) {
      this.message = ' Please fill all booking details.';
      return;
    }

    const key = `booking-${this.date}-${this.time}-${this.location}`;
    localStorage.setItem(key, JSON.stringify({
      date: this.date,
      time: this.time,
      location: this.location,
      mode: this.paymentMode
    }));

    this.message = ' Booking Confirmed!';
    this.isAvailable = false;

    this.showPopup = true;
    setTimeout(() => {
      this.showPopup = false;
      this.router.navigate(['/dashboard']);
    }, 2500);
  }
}
