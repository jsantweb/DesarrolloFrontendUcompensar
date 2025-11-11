import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutUs } from './pages/about-us/about-us';
import { Calculator } from './pages/calculator/calculator';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about-us', component: AboutUs },
  { path: 'products', component: Products },
  { path: 'contact', component: Contact },
  { path: 'calculator', component: Calculator },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login'),
  },
  {
    path: 'order',
    loadComponent: () => import('./pages/order/order'),
    canActivate: [authGuard],
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-detail/product-detail'),
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];
