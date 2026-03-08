//define as rotas da api
const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

//lista todos os pedidos
router.get("/", orderController.getAllOrders);
//busca pedido específico pelo orderId
router.get("/:orderId", orderController.getOrderById);
//cria um novo pedido com itens
router.post("/", orderController.createOrder);
//atualiza campos de um pedido existente
router.put("/:orderId", orderController.updateOrder);
//deleta pedido e itens referente ao pedido
router.delete("/:orderId", orderController.deleteOrder);

module.exports = router;