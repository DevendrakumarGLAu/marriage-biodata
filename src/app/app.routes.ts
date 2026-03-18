import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TemplatesComponent } from './pages/templates/templates.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { SignupComponent } from './pages/auth/signup/signup.component';
import { BuilderComponent } from './pages/builder/builder.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Biodata Builder - Home' },
  { path: 'templates', component: TemplatesComponent, title: 'Biodata Builder - Templates' },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'signup', component: SignupComponent, title: 'Sign Up' },
  { path: 'builder/:templateId', component: BuilderComponent, canActivate: [authGuard], title: 'Biodata Builder' },
  { path: '**', redirectTo: '' }
];
