import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ContactForm } from './contact-form/contact-form';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'formulaire', component: ContactForm },
  { path: '**', redirectTo: '' },
];
