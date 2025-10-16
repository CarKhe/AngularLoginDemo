import { RouterModule, Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Admin } from './pages/admin/admin/admin';
import { User } from './pages/user/user/user';
import { authGuard } from './auth/auth-guard';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: Login },
    {
        path: 'admin',
        component: Admin,
        canActivate: [authGuard],
        data: { role: 'admin' }, // solo admins
    },
    {
        path: 'user',
        component: User,
        canActivate: [authGuard],
        data: { role: 'user' },  // solo usuarios normales
    },
    { path: '**', redirectTo: '/login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
