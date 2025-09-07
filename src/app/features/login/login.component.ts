import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(
    private auth: AuthService, 
    private router: Router
  ) { }

  login() {
    this.auth.login();
    if (this.auth.isLoggedIn) {
      alert('Login successful!');
      this.router.navigate(['/dashboard']);  // redirect to dashboard after login
    } else {
      alert('Login failed. Please try again.');
    }
  }
}
