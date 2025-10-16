import { Component } from '@angular/core';
import { AuthService } from '../../../auth/auth.service';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-admin',
  imports: [MatButton],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class Admin {
  constructor(private auth: AuthService) {}
  logout() { this.auth.logout(); }
}
