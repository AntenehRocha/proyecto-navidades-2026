import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { auth } from '../auth-client';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);

  email: string = '';
  password: string = '';
  name: string = '';

  async registro() {
    const {data, error} = await auth.signUp.email({
      name: this.name,
      email: this.email,
      password: this.password,
    })

    if (error) {
      alert(error.message)
      return;
    }
  }
}
