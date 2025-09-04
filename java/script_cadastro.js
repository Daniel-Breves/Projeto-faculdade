
const formCadastro = document.getElementById('form-cadastro');

// VALIDAÇÃO DE CAMPOS

function validarCEP(cep) {
  cep = cep.replace(/[^\d]+/g, '');
  return cep.length === 8;
}

function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]+/g, '');

  if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) return false;

  let soma = 0, resto;

  for (let i = 1; i <= 9; i++) {
    soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf[9])) return false;

  soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf[10])) return false;

  return true;
}

function validarEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

function validarSenha(senha) {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(senha);
}

function confirmarSenha(senha, confsenha) {
  return confsenha === senha;
}
function validarCelular(celular) {
  const regex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
  return regex.test(celular);
}
// MÁSCARA E API DE CEP

const cepInput = document.getElementById('cep');

cepInput.addEventListener('input', () => {
  let cep = cepInput.value.replace(/\D+/g, '');
  if (cep.length === 8) {
    cep = cep.substring(0, 5) + '-' + cep.substring(5);
  }
  cepInput.value = cep;
});

cepInput.addEventListener('blur', () => {
  const cep = cepInput.value.replace(/\D+/g, '');
  const url = `https://viacep.com.br/ws/${cep}/json/`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (!data.erro) {
        document.getElementById('endereco').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
      } else {
        alert('CEP não encontrado');
      }
    })
    .catch(error => console.error(error));
});

// SUBMISSÃO DO FORMULÁRIO

formCadastro.addEventListener('submit', (e) => {
  e.preventDefault();

  // ... suas validações (CPF, Email, Senha, etc.)

  const cpf = document.getElementById('cpf').value;
  const email = document.getElementById('email').value;
  const senha = document.getElementById('senha').value;
  const confsenha = document.getElementById('confsenha').value;
  const cep = document.getElementById('cep').value;
  const celular = document.getElementsByName('Celular')[0].value;

if (!validarCelular(celular)) {
  alert('Celular inválido. Use o formato com DDD, ex: (21) 98765-4321');
  return;
}


  if (!validarCPF(cpf)) {
    alert('CPF inválido');
    return;
  }

  if (!validarEmail(email)) {
    alert('Email inválido');
    return;
  }

  if (!validarSenha(senha)) {
    alert('Senha inválida. Deve conter no mínimo 8 caracteres, com maiúsculas, minúsculas, números e especiais.');
    return;
  }

  if (!confirmarSenha(senha, confsenha)) {
    alert('As senhas não coincidem.');
    return;
  }

  if (!validarCEP(cep)) {
    alert('CEP inválido');
    return;
  }

    // 1) Monta o objeto de usuário
  const user = {
    nome: document.getElementById('nome').value,
    login: document.getElementById('login').value,
    email,
    senha,        // em app real, você nunca guarda senha limpa!
    cpf,
    celular,
    cep
  };

  // 2) Puxa lista existente de users ou inicia vazio
  const usuariosJSON = localStorage.getItem('usuarios');
  const usuarios = usuariosJSON ? JSON.parse(usuariosJSON) : [];

  // 3) Checa se login/email já existem
  if (usuarios.some(u => u.login === user.login)) {
    alert('Login já em uso');
    return;
  }
  if (usuarios.some(u => u.email === user.email)) {
    alert('E-mail já cadastrado');
    return;
  }

   const palavraChave = prompt('Crie uma palavra-chave de segurança. Ela será solicitada no login:');

if (!palavraChave) {
  alert('Você precisa inserir uma palavra-chave, mesmo que seja uma letra.');
  return;
}

user.palavraChave = palavraChave;

  // 4) Salva no localStorage
  usuarios.push(user);
  localStorage.setItem('usuarios', JSON.stringify(usuarios));

 

  alert('Cadastro realizado com sucesso! Agora faça login.');
  // 5) Redireciona para a página de login
  window.location.href = 'login.html';

  formCadastro.submit();

});