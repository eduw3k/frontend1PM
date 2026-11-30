import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  usuario = '';
  senha = '';

    constructor(private router: Router, private http: HttpClient) {}

entrar(): void {
  const credenciais = {
      username: this.usuario,
      password: this.senha
    };

    this.http.post(`${environment.apiUrl}/api/login`, credenciais, {
      responseType: 'text'
    }).subscribe({
      next: (token) => {
        sessionStorage.setItem('studium_token', token);
        this.router.navigate(['/produtos']);
      },
      error: () => {
        Swal.fire('Não foi possível entrar', 'Confira os dados e tente novamente.', 'error');
      }
    });
  }
}
