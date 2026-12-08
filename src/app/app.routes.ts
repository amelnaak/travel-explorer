import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Destinations } from './pages/destinations/destinations';
import { Details } from './pages/details/details';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { About } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'destinations', component: Destinations },
  { path: 'details/:id', component: Details },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'about', component: About },
  { path: '**', redirectTo: '' }
];
