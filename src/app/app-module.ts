import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './components/home/home';
import { Veg } from './components/veg/veg';
import { Nonveg } from './components/nonveg/nonveg';
import { Drinks } from './components/drinks/drinks';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';

@NgModule({
  declarations: [App, Home, Veg, Nonveg, Drinks, Login, Signup],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
