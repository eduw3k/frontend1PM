import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const authGuard: CanActivateChildFn = () => {
  const router = inject(Router);
  const login = router.createUrlTree(['/login']); // Prepara a rota de login para redirecionar quem estiver sem uma sessão válida
  const token = sessionStorage.getItem('studium_token');  // Busca o token que a tela de login salvou nesta aba

  if (!token) {
    return login;
  }

  try {
    const payload = token.split('.')[1] // Converte de Base64URL para Base64 para que o atob() consiga ler
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    const { exp } = JSON.parse(atob(payload));

    return typeof exp === 'number' && exp * 1000 > Date.now()
      ? true
      : login;
  } catch {  
    return login; // Se o token não puder ser lido, redireciona para o login
  }
};