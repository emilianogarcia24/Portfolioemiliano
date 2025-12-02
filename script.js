document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica para el Modal de Imagen

    // Obtener el modal
    const modal = document.getElementById('image-modal');
    // Obtener la imagen dentro del modal
    const modalImage = document.getElementById('modal-image');
    // Obtener el elemento para el pie de foto
    const captionText = document.getElementById('modal-caption');
    // Obtener el botón de cerrar (la X)
    const span = document.getElementsByClassName('modal-close')[0];

    // Obtener todas las imágenes con la clase 'project-image'
    const images = document.querySelectorAll('.project-image');

    // Asignar el evento de clic a cada imagen
    images.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = "block"; // Mostrar el modal
            modalImage.src = this.src;     // Colocar la fuente de la imagen en el modal
            // Opcional: usar el alt como pie de foto
            captionText.innerHTML = this.alt;
        });
    });

    // Cuando el usuario hace clic en <span> (x), cierra el modal
    span.onclick = function() {
        modal.style.display = "none";
    }

    // Cuando el usuario hace clic fuera de la imagen (en el área oscura), cierra el modal
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // El efecto hover sutil ya está en CSS, así que no se necesita más JS por ahora.
});