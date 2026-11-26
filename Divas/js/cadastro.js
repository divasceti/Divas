const formCadastro = document.getElementById('formCadastro');

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error('Para criar sua conta, abra o projeto por um endereço seguro (GitHub Pages ou Live Server), não diretamente pelo arquivo.');
  }
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

formCadastro?.addEventListener('submit', async event => {
  event.preventDefault();
  const nome = document.getElementById('nomeCadastro').value.trim();
  const email = document.getElementById('emailCadastro').value.trim().toLowerCase();
  const senha = document.getElementById('senhaCadastro').value;
  const confirmar = document.getElementById('confirmarSenha').value;
  const message = document.getElementById('cadastroMessage');
  const button = formCadastro.querySelector('button[type="submit"]');
  message.style.display = 'block';

  if (!nome || !email || !senha || !confirmar) {
    message.textContent = 'Preencha todos os campos obrigatórios.';
    return;
  }
  if (senha.length < 8) {
    message.textContent = 'A senha precisa ter pelo menos 8 caracteres.';
    return;
  }
  if (senha !== confirmar) {
    message.textContent = 'As senhas não coincidem. Confira os campos.';
    return;
  }

  try {
    button.disabled = true;
    button.textContent = 'CRIANDO CONTA...';
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
    const senhaHash = await hashPassword(senha, salt);
    const user = { nome, email, salt, senhaHash };
    localStorage.setItem('divasDemoUser', JSON.stringify(user));
    localStorage.setItem('divasUserName', nome);
    localStorage.removeItem('divasLoggedIn');
    message.textContent = 'Conta criada com sucesso! Agora entre com seu e-mail e senha.';
    formCadastro.reset();
    setTimeout(() => location.href = 'login.html', 900);
  } catch (error) {
    message.textContent = error.message || 'Não foi possível criar a conta. Tente novamente.';
  } finally {
    button.disabled = false;
    button.textContent = 'CRIAR CONTA  →';
  }
});
