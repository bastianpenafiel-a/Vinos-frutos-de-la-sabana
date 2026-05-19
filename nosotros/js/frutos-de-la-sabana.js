// ANIMACIÓN DE ENTRADA

const contenido = document.querySelector(".contenido");

window.addEventListener("load", () => {

    contenido.classList.add("active");

});

// EFECTO BOTÓN

const boton = document.querySelector(".boton");

boton.addEventListener("mouseenter", () => {

    boton.style.letterSpacing = ".35em";

});

boton.addEventListener("mouseleave", () => {

    boton.style.letterSpacing = ".25em";

});