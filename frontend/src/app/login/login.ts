import { Component, inject } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { auth } from '../auth-client';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);
  private http = inject(HttpClient);

  email: string = '';
  password: string = '';

  async login() {
    const { data, error } = await auth.signIn.email({
      email: this.email,
      password: this.password,
    });

    if (error) {
      alert(error.message);
      return;
    } else {
      this.http
        .post('https://api.antenehrocha.xyz/enviarCorreo', {
          email: this.email,
          asunto: 'Nuevo inicio de sesion',
        })
        .subscribe();
      this.router.navigate(['/dashboard']);
    }
  }
}
