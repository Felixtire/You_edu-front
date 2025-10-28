import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TelaInicialComponent } from './componentes/inicial/tela-inicial/tela-inicial.component';

import { TelaCadastroComponent } from './componentes/tela-cadastro/tela-cadastro.component';

const routes: Routes = [
  { path: '', redirectTo: '/inicial', pathMatch: 'full' }, // rota padrão
  { path: 'inicial', component: TelaInicialComponent },
  { path: 'cadastro', component: TelaCadastroComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
