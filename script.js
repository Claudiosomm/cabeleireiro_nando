// Montar mensagem automática do WhatsApp pelo formulário
document.getElementById("form").addEventListener("submit", function () {
    const nome = document.getElementById("nome").value;
    const tel = document.getElementById("tel").value;
    const msg = document.getElementById("msg").value;

    const texto =
`Olá! Gostaria de agendar um horário com o Nando.
Meu nome é ${nome}
Telefone: ${tel}
Mensagem adicional: ${msg}`;

    document.getElementById("whats-msg").value = texto;
});
