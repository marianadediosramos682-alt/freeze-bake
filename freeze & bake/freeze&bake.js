// Botón de promoción
document.getElementById("btnPromo").addEventListener("click", function () {
    alert("✨ PROMO ✨\nCompra 2 nieves y llévate una galleta GRATIS 🍪");
});

// Animación suave al hacer scroll
window.addEventListener("scroll", () => {
    document.querySelectorAll(".card, .test-card").forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 50) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});