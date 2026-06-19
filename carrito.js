document.addEventListener('DOMContentLoaded', () => {
    renderizarCarrito();
});

function obtenerCarrito() {
    return JSON.parse(localStorage.getItem('carrito')) || [];
}

function renderizarCarrito() {
    const contenedor = document.getElementById('carrito-items-wrapper');
    const resumenContenedor = document.querySelector('.carrito-resumen');
    const carrito = obtenerCarrito();

    if (!contenedor) return;

    // Si el carrito está vacío
    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="loading-state">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: #ccc; margin-bottom: 15px;"></i>
                <p>Tu carrito de Xuper Aseo está vacío.</p>
                <a href="index.html" class="btn-ver" style="display:inline-block; margin-top:15px;">Ir a Comprar</a>
            </div>
        `;
        // Ponemos los totales del resumen en cero
        actualizarResumen(0);
        return;
    }

    contenedor.innerHTML = '';
    let totalGeneral = 0;

    // Recorremos los productos que están guardados en el almacenamiento del navegador
    carrito.forEach(producto => {
        const subtotalProducto = producto.precio * producto.cantidad;
        totalGeneral += subtotalProducto;

        const itemHtml = `
            <div class="carrito-item-card">
                <img src="${producto.imagen_url}" alt="${producto.nombre}" class="cart-item-img">
                <div class="cart-item-details">
                    <h3>${producto.nombre}</h3>
                    <p class="cart-item-price">$${producto.precio.toLocaleString('es-CO')} COP</p>
                    <div class="cart-item-qty">
                        <span>Cantidad: <b>${producto.cantidad}</b></span>
                    </div>
                </div>
                <button class="btn-eliminar-item" onclick="eliminarDelCarrito(${producto.id_producto})">
                    <i class="fas fa-trash-alt"></i> Eliminar
                </button>
            </div>
        `;
        contenedor.innerHTML += itemHtml;
    });

    actualizarResumen(totalGeneral);
}

function actualizarResumen(total) {
    const resumenContenedor = document.querySelector('.carrito-resumen');
    if (!resumenContenedor) return;

    resumenContenedor.innerHTML = `
        <h3>Resumen del Pedido</h3>
        <div class="resumen-linea">
            <span>Subtotal:</span>
            <span>$${total.toLocaleString('es-CO')} COP</span>
        </div>
        <div class="resumen-linea">
            <span>Envío:</span>
            <span class="envio-gratis">${total > 0 ? 'Gratis' : '$0'}</span>
        </div>
        <hr style="margin: 15px 0; border: 0; border-top: 1px solid #eee;">
        <div class="resumen-linea total">
            <span>Total:</span>
            <span>$${total.toLocaleString('es-CO')} COP</span>
        </div>
        <button class="btn-proceder-pago" onclick="procederAlPago()" ${total === 0 ? 'disabled style="background:#ccc; cursor:not-allowed;"' : ''}>
            Proceder a la Compra <i class="fas fa-arrow-right"></i>
        </button>
    `;
}

function eliminarDelCarrito(id) {
    let carrito = obtenerCarrito();
    // Filtramos para dejar por fuera el producto que queremos borrar
    carrito = carrito.filter(item => item.id_producto !== id);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Recargamos la interfaz y actualizamos el número de la barra superior
    renderizarCarrito();
    if (typeof actualizarContadorMenu === 'function') actualizarContadorMenu();
}

function procederAlPago() {
    alert('🚀 ¡Simulación de Checkout Exitoso!\nTu pedido piloto de Xuper Aseo ha sido procesado simuladamente.');
    localStorage.removeItem('carrito'); // Limpiamos el carrito
    window.location.href = 'index.html';
}