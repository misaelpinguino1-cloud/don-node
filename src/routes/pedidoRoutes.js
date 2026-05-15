const express = require("express");

const router = express.Router();

const {
    guardarPedido,
    verPedidos
} = require("../controllers/pedidoController");

router.post("/pedido", guardarPedido);

router.get("/pedidos", verPedidos);

module.exports = router;