$(document).ready(function() {
    
    // 1. Inicializar los Tooltips de Bootstrap
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // 2. Evento 'click' y selector de ID para el botón de enviar correo
    $('#enviarCorreo').click(function() {
        alert('El correo fue enviado correctamente...');
    });

    // 3. Evento 'dblclick' y selector de etiqueta (h5) para INGREDIENTES y PREPARACIÓN
    // Cambia el color del texto a rojo al hacer doble clic de forma individual
    $('h5').on('dblclick', function() {
        $(this).css('color', 'red');
    });

    // 4. Evento 'click', método 'toggle' y selector de clase para las Cards
    // Oculta o muestra el texto de TODAS las tarjetas al hacer clic en cualquier título
    $('.card-title').click(function() {
        $('.card-text').toggle('slow');
    });

});