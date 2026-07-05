import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-not-found', standalone: true, imports: [RouterLink],
  template: `<div style="text-align:center;padding:80px;"><h1 style="font-size:5rem;color:#e94560;">404</h1><h3>Page Not Found</h3><a routerLink="/dashboard" style="display:inline-block;margin-top:20px;padding:10px 25px;background:#1a1a2e;color:white;text-decoration:none;border-radius:5px;">Dashboard</a></div>` })
export class NotFoundComponent {}
