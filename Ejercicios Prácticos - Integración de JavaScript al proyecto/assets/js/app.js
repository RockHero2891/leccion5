// botón para volver al inicio de la página con scroll suave

var boton = document.getElementById("btn-arriba");

// mostrar u ocultar el botón según la posición del scroll
window.addEventListener("scroll", function() {
    if (window.scrollY > 200) {
        boton.style.display = "block";
    } else {
        boton.style.display = "none";
    }
});

boton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
