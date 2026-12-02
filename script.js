function cadastrar();
  let usuario = document.getElementById("Usuário").value;
  let email = document.getElementById("email").value;
  let senha = document.getElementById("email").value;
  let confirmarSenha = document.getElementById("confirmar").value;

  if (senha !== confirmar){
    alert ("As senhas não são iguais!");
  
  }