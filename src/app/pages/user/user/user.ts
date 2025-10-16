import { Component } from '@angular/core';
import { AuthService } from '../../../auth/auth.service';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-user',
  imports: [MatButton],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User {
  constructor(private auth: AuthService) {}
  logout() { this.auth.logout(); }

}
