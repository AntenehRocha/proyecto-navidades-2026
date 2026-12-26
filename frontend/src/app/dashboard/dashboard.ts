import { Component, inject, OnInit, signal } from '@angular/core';
import { auth } from '../auth-client';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  nombre = signal('');
  email = signal('');
  id = signal('');
  horaRegistro = signal('');

  router = inject(Router);

  async ngOnInit() {
    const sesionActual = await auth.getSession();

    console.log(sesionActual.data?.user);

    const usuario = sesionActual.data?.user;

    if (!usuario) {
      return;
    }

    this.nombre.set(usuario.name);
    this.email.set(usuario.email);
    this.id.set(usuario.id);
    this.horaRegistro.set(new Date(usuario.createdAt).toLocaleDateString('es-ES'));
  }

  async cerrarSesion() {
    const { data, error } = await auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    this.router.navigate(['/login']);
  }
}
