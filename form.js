const form = document.querySelector("form");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("mensagem");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();

  if (nome === "" || email === "") {
    alert("Por favor, preencha Nome e E-mail.");
    return;
  }

  alert(`Obrigado pelo contato, ${nome}!`);

  nomeInput.value = "";
  emailInput.value = "";
  messageInput.value = "";
});
