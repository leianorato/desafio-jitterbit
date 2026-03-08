//importa o express
const express = require("express");
//importa o body-parser para processar JSON
const bodyParser = require("body-parser");
// importa as rotas de pedidos
const orderRoutes = require("./routes/orderRoutes");

//carrega as variáveis de ambiente
require("dotenv").config();

//cria uma instância do Express
const app = express();
// define a porta do servidor
const PORT = process.env.PORT;

// Permite que o Express leia requisições com corpo JSON
app.use(bodyParser.json());

// Rotas de pedidos prefixadas com /order
app.use("/order", orderRoutes);

//inicializa o server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});