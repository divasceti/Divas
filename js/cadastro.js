const formCadastro = document.getElementById("formCadastro");

formCadastro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("emailCadastro").value;
    const senha = document.getElementById("senhaCadastro").value;

    if (senha.length < 8) {
        alert("A senha precisa ter pelo menos 8 caracteres.");
        return;
    }

    // Demonstração: não armazenar senhas reais no navegador.
    alert("Cadastro recebido, " + nome + "!");

    formCadastro.reset();
});