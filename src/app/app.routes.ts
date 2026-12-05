import { Routes } from '@angular/router';
import { authGuardGuard } from './core/guards/auth-guard-guard';
import { adminGuard } from './core/guards/admin-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    canActivate:[authGuardGuard],
    children: [
      {
        path: 'landing-page',
        loadComponent: () => import('./pages/landing-page/landing-page').then((m) => m.LandingPage),
      },
      {
        path: 'packages',
        loadComponent: () => import('./pages/tour-package/tour-package').then((m) => m.TourPackage),
      },
      {
        path: 'packages/:slug',
        loadComponent: () =>
          import('./pages/detailed-tour/detailed-tour').then((m) => m.DetailedTour),
      },
      {
        path: 'enquiry',
        loadComponent: () => import('./pages/enquiry/enquiry').then((m) => m.Enquiry),
      },
      {
        path: 'enquiry/:id',
        loadComponent: () => import('./pages/detailed-enquiry/detailed-enquiry').then((m) => m.DetailedEnquiry),
      },
      {
        path: 'admin-panel',
        loadComponent: () => import('./pages/admin-panel/admin-panel').then((m) => m.AdminPanel),
        canActivate:[adminGuard],
        children: [
          {
            path: '',
            redirectTo: 'packages',
            pathMatch: 'full',
          },
          {
            path: 'itinerary-days',
            loadComponent: () =>
              import('./pages/itinerary-day/itinerary-day').then((m) => m.ItineraryDay),
          },
          {
            path: 'packages',
            loadComponent: () =>
              import('./pages/tour-package/tour-package').then((m) => m.TourPackage),
          },
          {
            path: 'enquiry',
            loadComponent: () => import('./pages/enquiry/enquiry').then((m) => m.Enquiry),
          },
          {
            path: 'destinations',
            loadComponent: () =>
              import('./pages/destination/destination').then((m) => m.Destination),
          },
          {
            path: 'customers',
            loadComponent: () =>
              import('./pages/partners-customers/partners-customers').then(
                (m) => m.PartnersCustomers,
              ),
          },
        ],
      },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
