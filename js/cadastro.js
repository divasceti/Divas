const formCadastro = document.getElementById('formCadastro');
formCadastro?.addEventListener('submit', event => {
  event.preventDefault();
  const nome = document.getElementById('nomeCadastro').value.trim();
  const email = document.getElementById('emailCadastro').value.trim().toLowerCase();
  const senha = document.getElementById('senhaCadastro').value;
  const confirmar = document.getElementById('confirmarSenha').value;
  const message = document.getElementById('cadastroMessage');
  message.style.display = 'block';

  if (senha.length < 8) {
    message.textContent = 'A senha precisa ter pelo menos 8 caracteres.';
    return;
  }
  if (senha !== confirmar) {
    message.textContent = 'As senhas não coincidem. Confira os campos.';
    return;
  }
  if (!nome || !email) {
    message.textContent = 'Preencha todos os campos obrigatórios.';
    return;
  }

  // Protótipo: guarda apenas nome e e-mail; não armazena a senha.
  localStorage.setItem('divasDemoUser', JSON.stringify({ nome, email }));
  localStorage.setItem('divasUserName', nome);
  localStorage.removeItem('divasLoggedIn');
  message.textContent = 'Conta criada! Agora faça login para acessar a loja.';
  formCadastro.reset();
  setTimeout(() => location.href = 'login.html', 1100);
});
