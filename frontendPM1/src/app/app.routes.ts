import { Routes } from '@angular/router';
import { LoginComponent } from './components/layout/login/login.component';
import { PrincipalComponent } from './components/layout/principal/principal.component';
import { Produtos } from './components/produtos/produtos';
import { PaginaCategoriasComponent } from './components/layout/pagina-categorias/pagina-categorias.component';
import { ProdutoDetailsComponent } from './components/produto/produto-details/produto-details.component';
import { PaginaAdmin } from './components/layout/pagina-admin/pagina-admin.component';
import { CarrinhoComponent } from './components/layout/carrinho/carrinho.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent,
    data: { modoCadastro: false }
  },
  {
    path: 'cadastro',
    component: LoginComponent,
    data: { modoCadastro: true }
  },
  {
    path: '',
    component: PrincipalComponent,
        canActivateChild: [authGuard],
    children: [
      {
        path: 'produtos',
        component: Produtos
      },
      {
        path: 'produtos/:id',
        component: ProdutoDetailsComponent
      },
      {
        path: 'produtos/categoria/:categoriaId',
        component: PaginaCategoriasComponent
      },
      {
        path: 'produtos/subcategoria/:subcategoriaId',
        component: PaginaCategoriasComponent
      },
      {
        path: 'carrinho',
        component: CarrinhoComponent
      },
      {
        path: 'admin',
        component: PaginaAdmin,
        canActivate: [adminGuard]
      }
    ]
  }
];
