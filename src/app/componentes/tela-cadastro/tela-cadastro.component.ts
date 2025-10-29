import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';


type TipoUsuario = 'ALUNO'| 'PROFESSOR';

type Usuario = {
  nome :string;
  login :string;
  senha: string;
  repetirSenha:string
  tipo : TipoUsuario;
}

@Component({
  selector: 'app-tela-cadastro',
  templateUrl: './tela-cadastro.component.html',
  styleUrls: ['./tela-cadastro.component.css']
})
export class TelaCadastroComponent {


  usuario: Usuario={
    nome: '',
    login: '',
    senha: '',
    repetirSenha:'',
    tipo:'ALUNO'
  }

  constructor(private http:HttpClient ){}

  cadastrar(){
    if(this.usuario.senha!== this.usuario.repetirSenha){
      alert("As senhas precisam ser iguais");
      return;
    };
    console.log(this.usuario);
    this.http.post('http://localhost:8080/cadastrar',this.usuario)
    .subscribe({
      next: (res) => console.log('Usuário cadastrado',res),
      error: (res) => console.log('Erro ao cadastrar', res)
    });
  }
};

