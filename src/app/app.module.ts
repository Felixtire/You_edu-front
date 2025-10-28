import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TelaInicialComponent } from './componentes/inicial/tela-inicial/tela-inicial.component';
import { TelaCadastroComponent } from './componentes/tela-cadastro/tela-cadastro.component';
import { AppRoutingModule } from './app-routing.module'; // <-- importando roteamento

@NgModule({
  declarations: [
    AppComponent,
    TelaInicialComponent,
    TelaCadastroComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule // <-- adicionando ao módulo
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
