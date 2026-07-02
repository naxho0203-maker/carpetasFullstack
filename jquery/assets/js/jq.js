$(document).ready(function() {
    
    // 1. Aplicamos los estilos CSS directamente con jQuery
    $("#caja-mensaje").css({
        "background-color": "#007bff",
        "color": "white",
        "padding": "20px",
        "border-radius": "8px",
        "font-family": "sans-serif",
        "text-align": "center",
        "width": "250px",
        "margin-top": "15px",
        "display": "none" // Crucial: debe estar oculto inicialmente para que fadeIn funcione
    });

    // 2. Evento clic para desencadenar la animación
    $("#btn-mostrar").click(function() {
        
        // Aparece gradualmente durante 800 milisegundos
        $("#caja-mensaje").fadeIn(5000); 
        
    });
});