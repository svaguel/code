// Animação suave do header
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    header.style.opacity = "1";
});

// Botão que mostra mensagem
document.getElementById("msg-btn").addEventListener("click", () => {
   alert("Obrigado por visitar meu site! Fique ligado nas próximas novidades do meu site!😄");
});

// Botão de modo escuro
document.getElementById("theme-btn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const btn = document.getElementById("theme-btn");
    if (document.body.classList.contains("dark-mode")) {
        btn.innerText = "☀ Modo Claro";
    } else {
        btn.innerText = "🌙 Modo Escuro";
    }
});