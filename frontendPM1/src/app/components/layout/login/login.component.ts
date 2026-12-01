import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  nomeCadastro = '';
  emailCadastro = '';
  telefoneCadastro = '';
  senhaCadastro = '';
  modoCadastro = false;
  cadastrando = false;

  constructor(private router: Router, private http: HttpClient, route: ActivatedRoute) {
    route.data.subscribe(data => {
      this.modoCadastro = data['modoCadastro'] === true;
    });
  }

  abrirCadastro(): void {
    this.router.navigate(['/cadastro']);
  }

  abrirLogin(): void {
    this.router.navigate(['/login']);
  }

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

  cadastrar(): void {
    const novaConta = {
      nome: this.nomeCadastro,
      email: this.emailCadastro,
      telefone: this.telefoneCadastro,
      senha: this.senhaCadastro
    };

    this.cadastrando = true;
    this.http.post(`${environment.apiUrl}/api/register`, novaConta).subscribe({
      next: () => {
        this.usuario = this.nomeCadastro;
        this.senha = '';
        this.cadastrando = false;
        this.abrirLogin();
        Swal.fire('Conta criada', 'Agora entre com seu usuário e senha.', 'success');
      },
      error: (error) => {
        this.cadastrando = false;
        const mensagem = typeof error.error === 'string'
          ? error.error
          : 'Confira os dados informados e tente novamente.';
        Swal.fire('Não foi possível criar a conta', mensagem, 'error');
      }
    });
  }
}
