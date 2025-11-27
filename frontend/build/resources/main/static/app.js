const API_URL = "http://localhost:8080/api";

// --- NAVEGACIÓN ---
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(div => div.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');

    // Cargar datos según la pestaña
    if(tabId === 'pedido') cargarCombos();
    if(tabId === 'clientes') cargarClientes();
    if(tabId === 'productos') cargarProductos();
    if(tabId === 'historial') cargarPedidos();
}

// --- GESTIÓN DE CLIENTES ---
async function cargarClientes() {
    const res = await fetch(`${API_URL}/clientes/todos`);
    const clientes = await res.json();
    const tbody = document.querySelector("#tablaClientes tbody");
    tbody.innerHTML = "";
    clientes.forEach(c => {
        tbody.innerHTML += `
            <tr>
                <td>${c.documento}</td>
                <td>${c.nombre}</td>
                <td><button class="btn-danger" onclick="eliminarCliente('${c.documento}')">Eliminar</button></td>
            </tr>`;
    });
    return clientes;
}

async function crearCliente() {
    const documento = document.getElementById("newCliDoc").value;
    const nombre = document.getElementById("newCliNom").value;
    if(!documento || !nombre) return alert("Complete los campos");

    await fetch(`${API_URL}/clientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documento, nombre })
    });
    cargarClientes();
    document.getElementById("newCliDoc").value = "";
    document.getElementById("newCliNom").value = "";
    alert("Cliente registrado");
}

async function eliminarCliente(doc) {
    if(!confirm("¿Seguro de eliminar este cliente?")) return;
    await fetch(`${API_URL}/clientes/${doc}`, { method: "DELETE" });
    cargarClientes();
}

// --- GESTIÓN DE PRODUCTOS ---
async function cargarProductos() {
    const res = await fetch(`${API_URL}/productos`);
    const productos = await res.json();
    const tbody = document.querySelector("#tablaProductos tbody");
    tbody.innerHTML = "";
    productos.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>$${p.precio}</td>
                <td>${p.stock}</td>
                <td><button class="btn-danger" onclick="eliminarProducto(${p.id})">Eliminar</button></td>
            </tr>`;
    });
    return productos;
}

async function crearProducto() {
    const nombre = document.getElementById("newProdNom").value;
    const precio = document.getElementById("newProdPre").value;
    const stock = document.getElementById("newProdStock").value;

    await fetch(`${API_URL}/productos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, precio, stock })
    });
    cargarProductos();
    alert("Producto registrado");
}

async function eliminarProducto(id) {
    if(!confirm("¿Eliminar producto?")) return;
    await fetch(`${API_URL}/productos/${id}`, { method: "DELETE" });
    cargarProductos();
}

// --- CREACIÓN DE PEDIDOS ---
async function cargarCombos() {
    const clientes = await cargarClientes();
    const productos = await cargarProductos();

    const selCli = document.getElementById("selectCliente");
    selCli.innerHTML = "";
    clientes.forEach(c => selCli.innerHTML += `<option value="${c.documento}">${c.nombre} (${c.documento})</option>`);

    const selProd = document.getElementById("selectProducto");
    selProd.innerHTML = "";
    productos.forEach(p => selProd.innerHTML += `<option value="${p.id}">${p.nombre} - $${p.precio} (Stock: ${p.stock})</option>`);
}

async function crearPedido() {
    const pedido = {
        documentoCliente: document.getElementById("selectCliente").value,
        productoId: document.getElementById("selectProducto").value,
        cantidad: document.getElementById("cantidad").value
    };

    const res = await fetch(`${API_URL}/pedidos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido)
    });

    if (res.ok) {
        alert("¡Pedido creado exitosamente!");
        showTab('historial');
    } else {
        alert("Error al crear pedido (Revise el Stock)");
    }
}

// --- HISTORIAL DE PEDIDOS ---
async function cargarPedidos() {
    const res = await fetch(`${API_URL}/pedidos`);
    const pedidos = await res.json();
    const tbody = document.querySelector("#tablaPedidos tbody");
    tbody.innerHTML = "";
    pedidos.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.cliente ? p.cliente.nombre : 'N/A'}</td>
                <td>${p.producto ? p.producto.nombre : 'N/A'}</td>
                <td>${p.cantidad}</td>
                <td>${p.fechaPedido}</td>
                <td><button class="btn-danger" onclick="eliminarPedido(${p.id})">Eliminar</button></td>
            </tr>`;
    });
}

async function eliminarPedido(id) {
    if(!confirm("¿Eliminar pedido?")) return;
    await fetch(`${API_URL}/pedidos/${id}`, { method: "DELETE" });
    cargarPedidos();
}

// Inicialización
showTab('pedido');