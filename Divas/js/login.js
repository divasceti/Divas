const formLogin = document.getElementById('loginForm');

// Abrir a tela de login encerra a sessão atual; é também a ação de sair da conta.
localStorage.removeItem('divasLoggedIn');

async function hashLoginPassword(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error('Abra o projeto pelo GitHub Pages ou pelo Live Server para usar o login.');
  }
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

formLogin?.addEventListener('submit', async event => {
  event.preventDefault();
  const email = document.getElementById('emailLogin').value.trim().toLowerCase();
  const senha = document.getElementById('senhaLogin').value;
  const message = document.getElementById('loginMessage');
  const button = formLogin.querySelector('button[type="submit"]');
  let user = null;
  try { user = JSON.parse(localStorage.getItem('divasDemoUser') || 'null'); } catch {}
  message.style.display = 'block';

  if (!user || !user.email) {
    message.textContent = 'Você ainda não tem uma conta. Vamos direcionar você para o cadastro.';
    setTimeout(() => location.href = 'cadastro.html', 1000);
    return;
  }
  if (user.email !== email) {
    message.textContent = 'E-mail não encontrado. Confira o e-mail ou crie uma conta.';
    return;
  }
  if (!user.salt || !user.senhaHash) {
    message.textContent = 'Esta conta foi criada na versão anterior e não possui senha salva. Crie sua conta novamente.';
    setTimeout(() => location.href = 'cadastro.html', 1800);
    return;
  }

  try {
    button.disabled = true;
    button.textContent = 'VERIFICANDO...';
    const senhaHash = await hashLoginPassword(senha, user.salt);
    if (senhaHash !== user.senhaHash) {
      message.textContent = 'Senha incorreta. Confira sua senha e tente novamente.';
      return;
    }
    localStorage.setItem('divasLoggedIn', 'true');
    localStorage.setItem('divasUserName', user.nome || '');
    message.textContent = `Olá, ${user.nome || 'cliente'}! Login realizado com sucesso.`;
    setTimeout(() => location.href = 'telainicial.html', 650);
  } catch (error) {
    message.textContent = error.message || 'Não foi possível entrar. Tente novamente.';
  } finally {
    button.disabled = false;
    button.textContent = 'ENTRAR  →';
  }
});
