import { Routes } from '@angular/router';
import { Index } from './index/index';
import { Contact } from './contact/contact';
import { Feedback } from './feedback/feedback';
import { About } from './about/about';
import { Register } from './register/register';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Payment } from './payment/payment';
import { Admin } from './admin/admin';

export const routes: Routes = [
  { path: '', component: Index },
  { path: 'contact', component: Contact },
  { path: 'feedback', component: Feedback },
  { path: 'about', component: About },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'payment', component: Payment },
  { path: 'admin', component: Admin },
];
