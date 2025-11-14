$(document).ready(function() {
    const botonTema = document.getElementById('cambiar-tema');
    const cuerpo = document.body;

    // Tema guardado en localStorage para que se muestre cuando cambiamos de pagina
    const temaGuardado = localStorage.getItem('tema');
    if (temaGuardado) {
        cuerpo.classList.add(temaGuardado);
    }

    botonTema.addEventListener('click', () => {
        cuerpo.classList.toggle('modo-oscuro');

        // guardamos el tema en localStorage seleccionado por el usuario (si es light mode lo eliminamos)
        if (cuerpo.classList.contains('modo-oscuro')) {
            localStorage.setItem('tema', 'modo-oscuro');
        } else {
            localStorage.removeItem('tema');
        }
    });
});
