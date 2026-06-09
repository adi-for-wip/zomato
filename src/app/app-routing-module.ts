import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Veg } from './components/veg/veg';
import { Nonveg } from './components/nonveg/nonveg';
import { Drinks } from './components/drinks/drinks';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';

const routes: Routes = [
  
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'veg', component: Veg },
  { path: 'nonveg', component: Nonveg },
  { path: 'drinks', component: Drinks },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: '**', component: Home }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
