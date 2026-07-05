import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
/** @author Gonuguntala Jaikar Ramu */
@Component({ selector: 'app-root', standalone: true, imports: [RouterOutlet, NavbarComponent],
  template: `<app-navbar></app-navbar><main style="max-width:1100px;margin:0 auto;padding:20px;"><router-outlet></router-outlet></main>` })
export class AppComponent {}
