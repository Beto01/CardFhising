document.addEventListener('DOMContentLoaded', function() {
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevArrow = document.getElementById('prev-arrow');
    const nextArrow = document.getElementById('next-arrow');

    let currentIndex = 0; // Índice de la imagen/miniatura actualmente mostrada

    // Función para actualizar la galería (imagen principal y miniatura activa)
    function updateGallery(index) {
        // Asegurarse de que el índice esté dentro de los límites
        if (index < 0) {
            index = thumbnails.length - 1; // Va al final si estaba en el primero
        } else if (index >= thumbnails.length) {
            index = 0; // Va al principio si estaba en el último
        }

        const newThumbnail = thumbnails[index];
        const largeSrc = newThumbnail.getAttribute('data-large-src');

        // Cambia la imagen principal
        mainImage.src = largeSrc;
        mainImage.alt = newThumbnail.alt; // Actualiza el texto alternativo

        // Actualiza la clase 'active' en las miniaturas
        document.querySelector('.thumbnail.active')?.classList.remove('active'); // Quita 'active' de la anterior (si existe)
        newThumbnail.classList.add('active');

        // Actualiza el índice actual
        currentIndex = index;
    }

    // Event listeners para las miniaturas (actualiza el índice al hacer clic)
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            updateGallery(index); // Llama a la función de actualización con el nuevo índice
        });
    });

    // Event listener para la flecha "anterior"
    prevArrow.addEventListener('click', function() {
        updateGallery(currentIndex - 1); // Muestra la imagen anterior
    });

    // Event listener para la flecha "siguiente"
    nextArrow.addEventListener('click', function() {
        updateGallery(currentIndex + 1); // Muestra la imagen siguiente
    });

    // Inicializar la galería con la primera imagen o la que tenga 'active'
    const initialActiveThumbnail = document.querySelector('.thumbnail.active');
    if (initialActiveThumbnail) {
        // Encuentra el índice de la miniatura activa inicial
        currentIndex = Array.from(thumbnails).indexOf(initialActiveThumbnail);
        if (currentIndex === -1) currentIndex = 0; // Seguridad por si acaso
    } else if (thumbnails.length > 0) {
        // Si ninguna está activa, activa la primera
        currentIndex = 0;
        thumbnails[0].classList.add('active');
    }

    // Asegurarse de que la imagen principal inicial coincide con la miniatura activa
    if (thumbnails.length > 0) {
        updateGallery(currentIndex); // Llama a updateGallery para establecer el estado inicial correcto
    }

});
