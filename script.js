// Destaca o link do menu referente à página atual
const menuLinks = document.querySelectorAll(".menu a");
menuLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("ativo");
  }
});

// Validação simples do formulário de contato
const form = document.getElementById("formContato");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome.length < 3) {
      alert("Digite um nome válido.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      alert("Digite um e-mail válido.");
      return;
    }
    if (mensagem.length < 10) {
      alert("Digite uma mensagem mais detalhada.");
      return;
    }

    alert("Mensagem enviada com sucesso!");
    form.reset();
  });
}
