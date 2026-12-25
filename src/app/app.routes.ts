import { Routes } from '@angular/router';
import { AdminGuards } from './core/guards/admin.guards';
import { UserGuard } from './core/guards/userGuard';

export const routes: Routes = [
  {
    path: 'rooms',
    loadComponent: () => import('./rooms/pages/room-list/room-list').then((m) => m.RoomList),
  },

  {
    path: 'rooms/:id',
    loadComponent: () =>
      import('./rooms/pages/room-details/room-details').then((m) => m.RoomDetails),
  },

  {
    path: 'rooms/:id/edit',
    canActivate: [AdminGuards],
    loadComponent: () => import('./rooms/pages/room-edit/room-edit').then((m) => m.RoomEdit),
  },

  {
    path: 'create',
    canActivate: [AdminGuards],
    loadComponent: () => import('./rooms/pages/room-create/room-create').then((m) => m.RoomCreate),
  },

  {
    path: 'auth/login',
    loadComponent: () => import('./auth/pages/login/login').then((m) => m.Login),
  },

  {
    path: 'auth/register',
    loadComponent: () => import('./auth/pages/register/register').then((m) => m.Register),
  },

  {
    path: 'user',
    canActivate: [AdminGuards],
    loadComponent: () => import('./user/pages/user-list/user-list').then((m) => m.UserList),
  },

  {
    path: 'user/me',
    canActivate: [UserGuard],
    loadComponent: () =>
      import('./user/pages/user-profile/user-profile').then((m) => m.UserProfile),
  },

  {
    path: 'user/profile/edit',
    canActivate: [UserGuard],
    loadComponent: () =>
      import('./user/pages/user-profile-edit/user-profile-edit').then((m) => m.UserProfileEdit),
  },

  {
    path: 'user/:id/edit',
    canActivate: [AdminGuards],
    loadComponent: () => import('./user/pages/user-edit/user-edit').then((m) => m.UserEdit),
  },
  {
    path: 'rooms/:id/reservation',
    canActivate: [UserGuard],
    loadComponent: () =>
      import('./reservations/pages/reservation-create/reservation-create').then(
        (m) => m.ReservationCreate,
      ),
  },
  {
    path: 'reservations',
    canActivate: [AdminGuards],
    loadComponent: () =>
      import('./reservations/pages/reservation-list/reservation-list').then(
        (m) => m.ReservationList,
      ),
  },

  {
    path: 'my-reservations',
    canActivate: [UserGuard],
    loadComponent: () =>
      import('./reservations/pages/my-reservations/my-reservations').then((m) => m.MyReservations),
  },

  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/pages/home/home').then((m) => m.Home),
  },

  { path: '**', redirectTo: '' },
];
