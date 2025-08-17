document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        displayError('No se ha especificado un producto.');
        return;
    }

    fetch('products.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No se pudo cargar la base de datos de productos.');
            }
            return response.json();
        })
        .then(products => {
            const product = products.find(p => p.id === productId);

            if (product) {
                displayProduct(product);
            } else {
                displayError(`El producto con ID "${productId}" no fue encontrado.`);
            }
        })
        .catch(error => {
            console.error('Error al cargar el producto:', error);
            displayError(error.message);
        });
});

function displayProduct(product) {
    // --- Actualizar metadatos y título de la página ---
    document.title = product.name; 

    // --- Rellenar información del producto ---
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-description').innerHTML = product.description; // Usamos innerHTML por si la descripción tiene <br>
    document.getElementById('product-flavor').textContent = product.flavor;
    document.getElementById('product-summary').textContent = product.summary;

    // --- Generar lista de beneficios ---
    const benefitsList = document.getElementById('product-benefits');
    benefitsList.innerHTML = ''; // Limpiar por si acaso
    product.benefits.forEach(benefitText => {
        const li = document.createElement('li');
        li.textContent = benefitText;
        benefitsList.appendChild(li);
    });

    // --- Manejar galería de imágenes ---
    const mainImage = document.getElementById('main-product-image');
    const thumbnailContainer = document.getElementById('thumbnail-container');
    thumbnailContainer.innerHTML = ''; // Limpiar contenedor de miniaturas

    if (product.images && product.images.length > 0) {
        mainImage.src = product.images[0];
        mainImage.alt = `Imagen principal de ${product.name}`;

        product.images.forEach((src, index) => {
            const thumb = document.createElement('img');
            thumb.src = src;
            thumb.alt = `Miniatura ${index + 1}`;
            thumb.classList.add('thumbnail');
            if (index === 0) {
                thumb.classList.add('active');
            }
            thumb.addEventListener('click', () => {
                mainImage.src = src;
                // Actualizar la clase 'active' en las miniaturas
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
            thumbnailContainer.appendChild(thumb);
        });
    }
}

function displayError(message) {
    const container = document.querySelector('.product-container');
    if (container) {
        container.innerHTML = `<p style="text-align: center; color: red;">${message}</p>`;
    }
}
