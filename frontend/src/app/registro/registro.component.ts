import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { auth } from '../auth-client';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-registro',
  styleUrl: './registro.component.css',
  templateUrl: './registro.component.html',
})
export class registro {
  private router = inject(Router);

  email: string = '';
  password: string = '';
  name: string = '';

  async registro() {
    const { data, error } = await auth.signUp.email({
      name: this.name,
      email: this.email,
      password: this.password,
    });

    if (error) {
      alert(error.message);
      return;
    } else {
      this.router.navigate(['/dashboard']);
    }
  }
}
