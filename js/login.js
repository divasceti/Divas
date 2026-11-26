const formLogin = document.getElementById('loginForm');
formLogin?.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('emailLogin').value.trim().toLowerCase();
  const senha = document.getElementById('senhaLogin').value;
  const message = document.getElementById('loginMessage');
  let user = null;
  try { user = JSON.parse(localStorage.getItem('divasDemoUser') || 'null'); } catch {}
  message.style.display = 'block';

  if (!user || !user.email) {
    message.textContent = 'Você precisa criar uma conta antes de entrar. Vamos direcionar você para o cadastro.';
    setTimeout(() => location.href = 'cadastro.html', 1100);
    return;
  }
  if (user.email !== email || !senha) {
    message.textContent = 'E-mail não encontrado. Confira os dados ou crie uma conta.';
    return;
  }
  localStorage.setItem('divasLoggedIn', 'true');
  localStorage.setItem('divasUserName', user.nome || '');
  message.textContent = `Olá, ${user.nome || 'cliente'}! Login realizado com sucesso.`;
  setTimeout(() => location.href = 'telainicial.html', 700);
});
