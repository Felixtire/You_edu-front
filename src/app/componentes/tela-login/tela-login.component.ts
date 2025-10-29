import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';


type UsuarioLogin ={
  login: string;
  senha: string;
}


@Component({
  selector: 'app-tela-login',
  templateUrl: './tela-login.component.html',
  styleUrls: ['./tela-login.component.css']
})
export class TelaLoginComponent {

  usuarioLogado: UsuarioLogin={
    login:'',
    senha:''
  }
constructor(private http:HttpClient ){}

logar(){
  console.log(this.usuarioLogado);
  this.http.post('http://localhost:8080/login',this.usuarioLogado)
  .subscribe({
    next: (res) => console.log('Logado',res),
    error: (res) => console.log('Erro ao logar',res)
  });
}



}
