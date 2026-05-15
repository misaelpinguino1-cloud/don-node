const pedidos = require("../models/pedidoModel");

const guardarPedido = (req, res) => {

    let { nombre, tamano, cantidad } = req.body;

    let ingredientes = req.body.ingredientes || [];

    if (!Array.isArray(ingredientes)) {
        ingredientes = [ingredientes];
    }

    let base = 0;
    let extra = 0;

    if (tamano === "Chica") {
        base = 3990;
        extra = 500;
    }

    if (tamano === "Mediana") {
        base = 5990;
        extra = 800;
    }

    if (tamano === "Grande") {
        base = 8490;
        extra = 1200;
    }

    let extras = 0;

    if (ingredientes.length > 3) {
        extras = ingredientes.length - 3;
    }

    let precioUnitario = base + (extras * extra);

    let total = precioUnitario * cantidad;

    pedidos.push({
        nombre,
        tamano,
        ingredientes,
        precioUnitario,
        cantidad,
        total
    });

    res.redirect("/pedidos");
};

const verPedidos = (req, res) => {

    let filas = "";
    let totalGeneral = 0;

    pedidos.forEach(p => {

        totalGeneral += p.total;

        filas += `
        <tr>
            <td>${p.nombre}</td>
            <td>${p.tamano}</td>
            <td>${p.ingredientes.join(", ")}</td>
            <td>$${p.precioUnitario}</td>
            <td>${p.cantidad}</td>
            <td>$${p.total}</td>
        </tr>
        `;
    });

    res.send(`
    <html>
    <head>
        <title>Pedidos</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>

    <body class="container mt-5">

        <h1>Lista de Pedidos</h1>

        <table class="table table-bordered">

            <tr>
                <th>Nombre</th>
                <th>Tamaño</th>
                <th>Ingredientes</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Total</th>
            </tr>

            ${filas}

        </table>

        <h3>Total acumulado: $${totalGeneral}</h3>

        <a href="/" class="btn btn-primary">
            Volver
        </a>

    </body>
    </html>
    `);
};

module.exports = {
    guardarPedido,
    verPedidos
};