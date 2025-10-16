import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [MatCardModule,MatInputModule,FormsModule, MatButton],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService) {}

  login() {
    const success = this.auth.login(this.email, this.password);
    if (!success) this.error = 'Credenciales incorrectas';
  }

}
