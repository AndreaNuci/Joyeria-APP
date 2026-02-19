let carrito = [];

const productos = [
    {
        id: 1,
        nombre: "Anillo Oro Elegante",
        categoria: "anillos",
        material: "oro",
        evento: "boda",
        precio: 5000
    },
    {
        id: 2,
        nombre: "Collar Plata Clásico",
        categoria: "collares",
        material: "plata",
        evento: "bautismo",
        precio: 2500
    },
    {
        id: 3,
        nombre: "Pulsera Diamante Premium",
        categoria: "pulseras",
        material: "diamante",
        evento: "navidad",
        precio: 8000
    }
];

function mostrarProductos(lista) {
    const contenedor = document.getElementById("productos");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    lista.forEach(producto => {
        contenedor.innerHTML += `
            <div class="card">
                <h3>${producto.nombre}</h3>
                <p>Material: ${producto.material}</p>
                <p>Evento: ${producto.evento}</p>
                <p>Precio: $${producto.precio}</p>
                <button onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
            </div>
        `;
    });
}

function buscar() {
    const texto = document.getElementById("busqueda").value.toLowerCase();

    const filtrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto) ||
        p.material.toLowerCase().includes(texto) ||
        p.evento.toLowerCase().includes(texto) ||
        p.precio.toString().includes(texto)
    );

    mostrarProductos(filtrados);
}

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    alert("Producto agregado al carrito");
}

function mostrarCarrito() {
    const contenedor = document.getElementById("carrito");
    if (!contenedor) return;

    contenedor.innerHTML = "";
    let total = 0;

    carrito.forEach(p => {
        total += p.precio;
        contenedor.innerHTML += `
            <div class="card">
                <h3>${p.nombre}</h3>
                <p>$${p.precio}</p>
            </div>
        `;
    });

    contenedor.innerHTML += `<h2>Total: $${total}</h2>`;
}

mostrarProductos(productos);