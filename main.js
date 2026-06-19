// ==========================================
// ARCHIVO: frontend/js/main.js
// ==========================================

// URL de nuestra API local del Backend
const API_URL = 'http://localhost:3000/api/productos';

// Esperar a que el HTML de la página cargue por completo antes de ejecutar
document.addEventListener('DOMContentLoaded', () => {
    cargarProductosCatálogo();
});

/**
 * Función principal para traer los productos desde MySQL y pintarlos en el catálogo
 */
async function cargarProductosCatálogo() {
    const contenedor = document.getElementById('contenedor-productos');
    
    // Si no estamos en una página con este contenedor, detenemos la función
    if (!contenedor) return;

    try {
        // 1. Petición en vivo al servidor backend
        const respuesta = await fetch(API_URL);
        
        if (!respuesta.ok) {
            throw new Error('No se pudo conectar con el servidor de productos.');
        }

        // 2. Convertimos los datos JSON recibidos de la base de datos
        const productos = await respuesta.json();

        // Limpiamos el mensaje de "Cargando..." del contenedor
        contenedor.innerHTML = '';

        // 3. Validación por si la base de datos está vacía
        if (productos.length === 0) {
            contenedor.innerHTML = '<p class="loading-state">No hay productos disponibles en este momento.</p>';
            return;
        }

        // 4. Recorremos cada producto de XAMPP y construimos su tarjeta visual
// 4. Recorremos cada producto de XAMPP y construimos su tarjeta visual
        productos.forEach(producto => {
            
            const imagenValida = (producto.imagen_url && producto.imagen_url.startsWith('http')) 
                ? producto.imagen_url 
                : 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop';

            // 🌟 CAMBIO: Se remueve el botón "Ver detalle" y se asigna el onclick a toda la tarjeta (.producto-card)
            const tarjetaHtml = `
                <div class="producto-card" onclick="window.location.href='producto.html?id=${producto.id_producto}'">
                    <img src="${imagenValida}" alt="${producto.nombre}" class="producto-img" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop';">
                    <div class="producto-info">
                        <h3 class="producto-titulo">${producto.nombre}</h3>
                        <p class="producto-descripcion">${producto.descripcion}</p>
                        <p class="producto-precio">$${producto.precio.toLocaleString('es-CO')}</p>
                        <div class="producto-acciones" onclick="event.stopPropagation();">
                            <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id_producto})">
                                Agregar al Carrito
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            contenedor.innerHTML += tarjetaHtml;
        });

    } catch (error) {
        console.error('❌ Error en el frontend:', error);
        contenedor.innerHTML = `
            <div class="loading-state">
                <i class="fas fa-exclamation-circle" style="color: #dc3545; font-size: 2rem; margin-bottom: 10px;"></i>
                <p>Hubo un problema al conectar con el catálogo de Xuper Aseo.</p>
                <small style="color: #888;">Asegúrate de tener el comando 'node server.js' corriendo.</small>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    actualizarContadorMenu();
});

function obtenerCarrito() {
    // Trae el carrito de la memoria, si no existe devuelve un arreglo vacío
    return JSON.parse(localStorage.getItem('carrito')) || [];
}

async function agregarAlCarrito(id) {
    try {
        // Consultamos a nuestra API la información actualizada de este producto específico
        const respuesta = await fetch(`${API_URL}/${id}`);
        if (!respuesta.ok) throw new Error('No se pudo obtener el producto');
        const producto = await respuesta.json();

        let carrito = obtenerCarrito();

        // Verificar si el producto ya está en el carrito
        const existe = carrito.find(item => item.id_producto === producto.id_producto);

        if (existe) {
            existe.cantidad += 1; // Si existe, aumentamos la cantidad
        } else {
            producto.cantidad = 1; // Si es nuevo, iniciamos la cantidad en 1
            carrito.push(producto);
        }

        // Guardamos el carrito actualizado en la memoria del navegador
        localStorage.setItem('carrito', JSON.stringify(carrito));
        
        actualizarContadorMenu();
        alert(`🛒 ¡${producto.nombre} añadido al carrito con éxito!`);

    } catch (error) {
        console.error('Error al añadir al carrito:', error);
        alert('No se pudo añadir el producto en este momento.');
    }
}

function actualizarContadorMenu() {
    const contador = document.getElementById('carrito-contador');
    if (!contador) return;
    
    const carrito = obtenerCarrito();
    // Sumamos todas las cantidades de los productos en el carrito
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contador.textContent = totalItems;
}