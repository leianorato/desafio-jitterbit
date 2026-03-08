const Order = require("../models/order");

// Retorna todos os pedidos
exports.getAllOrders = (req, res) => {
  Order.getAllOrders((err, orders) => {
    //erro 500 caso não consiga fazer, imprimindo o erro
    if (err) {
      res.status(500).json({ error: err }); 
      return; 
    }
    //retorna lista de pedidos
    res.json(orders);
  });
};

//retorna um pedido específico pelo orderId
exports.getOrderById = (req, res) => {
  Order.getOrderById(req.params.orderId, (err, order) => {
    //erro 500 caso não consiga fazer o get, imprimindo o erro
    if (err) {
      res.status(500).json({ error: err });
      return; 
    }
    //not found se não existir
    if (!order || order.length === 0) {
      res.status(404).json({ message: "Order not found" });
      return;
    }
    //pedido encontrado
    res.json(order);
  });

   
};

// Cria um novo pedido com seus itens
exports.createOrder = (req, res) => {
  const body = req.body;
 // Mapeia os campos do JSON de entrada para o formato do banco
  const order = {
    orderId: body.numeroPedido,
    value: body.valorTotal,
    creationDate: body.dataCriacao
  };

   const items = body.items.map(item => ({
    orderId: body.numeroPedido,
    productId: item.idItem,
    quantity: item.quantidadeItem,
    price: item.valorItem
  }));

  Order.createOrder(order, items, (err) => {

    if (err) {
      res.status(500).json(err);
      return;
    }

    res.status(201).json({
      message: "Order created successfully"
    });
  })

};

// Atualiza apenas o valor de um pedido existente
exports.updateOrder = (req, res) => {

  const updatedOrder = {
    value: req.body.value
  };

  Order.updateOrder(req.params.orderId, updatedOrder, (err) => {
    if (err) {
      res.status(500).json(err);
      return;
    }
    res.json({ message: "Order updated" });
  });

};

// Deleta um pedido existente
exports.deleteOrder = (req, res) => {
  Order.deleteOrder(req.params.orderId, (err) => {
    if (err) {
      res.status(500).json(err);
      return;
    }
    res.json({ message: "Order deleted" });
  });
};