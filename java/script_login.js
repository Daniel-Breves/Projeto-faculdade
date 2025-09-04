const formLogin = document.getElementById('form-login');

formLogin.addEventListener('submit', e => {
  e.preventDefault();

  const login = document.getElementById('login').value.trim();
  const senha = document.getElementById('senha').value.trim();

  const usuariosJSON = localStorage.getItem('usuarios');
  const usuarios = usuariosJSON ? JSON.parse(usuariosJSON) : [];

  const user = usuarios.find(u => u.login === login && u.senha === senha);

  if (!user) {
    alert('Usuário não encontrado ou senha incorreta!');
    return;
  }

  const palavraChave = prompt('Digite sua palavra-chave de segurança:');

if (user.palavraChave !== palavraChave) {
  alert('Palavra-chave incorreta!');
  return;
}

  // 👇 Essa linha faz o site reconhecer que alguém está logado!
  localStorage.setItem('usuarioLogado', JSON.stringify(user));

  window.location.href = 'gospelflix.html';
});