// Mostra a data atual no rodapé
document.addEventListener("DOMContentLoaded", function() {
  const dataElement = document.getElementById("data");
  if (dataElement) {
    const hoje = new Date();
    const dataFormatada = hoje.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
    dataElement.textContent = "Última atualização: " + dataFormatada;
  }
});

// Validação do formulário de contato
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {
      alert("Por favor, preencha todos os campos.");
    } else {
      alert("Obrigado, " + nome + "! Sua mensagem foi enviada.");
      form.reset();
    }
  });
}
