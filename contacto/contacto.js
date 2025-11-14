$(document).ready(function() {
    // Código para cambio de tema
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

    // Validación del formulario de contacto
    $('#formulario-contacto').on('submit', function(e) {
        e.preventDefault();

        // limpio mensajes de error previos
        $('.mensaje-error').text('').hide();

        // variables de validación
        let esValido = true;

        // validar nombre completo
        const nombre = $('#nombre').val().trim();
        if (nombre === '') {
            $('#error-nombre').text('El nombre completo es obligatorio').show();
            esValido = false;
        }

        // validar email
        const email = $('#email').val().trim();
        if (email === '') {
            $('#error-email').text('El email es obligatorio').show();
            esValido = false;
        } else if (!validarEmail(email)) {
            $('#error-email').text('Por favor, ingrese un email válido').show();
            esValido = false;
        }

        // validar Comentarios
        const comentarios = $('#comentarios').val().trim();
        if (comentarios === '') {
            $('#error-comentarios').text('Los comentarios son obligatorios').show();
            esValido = false;
        }

        // si esta todo ok muestro mensaje en alerta de que se envio correctamente
        if (esValido) {
            alert('¡Mensaje enviado exitosamente!');
            // Opcional: limpiar el formulario
            $('#formulario-contacto')[0].reset();
        }
    });

    // funcion para validar formato de email
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // limpiar errores cuando el usuario empiece a escribir
    $('#nombre, #email, #comentarios').on('input', function() {
        const errorId = '#error-' + $(this).attr('id');
        $(errorId).text('').hide();
    });
});
