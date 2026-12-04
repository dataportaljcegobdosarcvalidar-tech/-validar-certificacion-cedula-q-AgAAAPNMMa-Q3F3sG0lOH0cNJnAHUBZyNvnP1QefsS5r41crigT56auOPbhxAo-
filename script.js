$(document).ready(function() {
    // Máscara automática para cédula
    $('#txtCedula').on('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 3 && value.length <= 10) {
            value = value.substring(0, 3) + '-' + value.substring(3);
        } else if (value.length > 10) {
            value = value.substring(0, 3) + '-' + value.substring(3, 10) + '-' + value.substring(10, 11);
        }
        e.target.value = value;
    });

    // Acción al presionar Consultar
    $('#formValidar').on('submit', function(e) {
        e.preventDefault();
        const cedula = $('#txtCedula').val().trim();

        if (cedula.length < 13) {
            $('#errorContainer').removeClass('d-none');
            return;
        }

        $('#errorContainer').addClass('d-none');

        // Ocultar sección de búsqueda e invocar la vista de resultados
        $('#seccionBusqueda').addClass('d-none');
        $('#seccionResultado').removeClass('d-none');
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Botón para volver a la pantalla de búsqueda
    $('#btnVolver').on('click', function() {
        $('#seccionResultado').addClass('d-none');
        $('#seccionBusqueda').removeClass('d-none');
        $('#txtCedula').val('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});