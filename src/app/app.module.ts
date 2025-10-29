import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';


import { AppComponent } from './app.component';
import { TelaInicialComponent } from './componentes/inicial/tela-inicial/tela-inicial.component';
import { TelaCadastroComponent } from './componentes/tela-cadastro/tela-cadastro.component';
import { AppRoutingModule } from './app-routing.module';
import { TelaLoginComponent } from './componentes/tela-login/tela-login.component';
import { TelaRedefinirSenhaComponent } from './componentes/tela-redefinir-senha/tela-redefinir-senha.component'; 

@NgModule({
  declarations: [
    AppComponent,
    TelaInicialComponent,
    TelaCadastroComponent,
    TelaLoginComponent,
    TelaRedefinirSenhaComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
