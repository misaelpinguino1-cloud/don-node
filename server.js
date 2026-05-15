const express = require("express");
const path = require("path");

const app = express();

const rutas = require("./src/routes/pedidoRoutes");

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/", rutas);

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});