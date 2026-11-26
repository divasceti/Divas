(() => {
  const allowed = ['index.html', 'cadastro.html', 'login.html', 'termos.html', 'privacidade.html'];
  const current = location.pathname.split('/').pop() || 'index.html';
  if (!allowed.includes(current) && localStorage.getItem('divasLoggedIn') !== 'true') {
    location.replace(localStorage.getItem('divasDemoUser') ? 'login.html' : 'cadastro.html');
  }
})();
