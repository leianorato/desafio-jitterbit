const db = require('../config/database');

//query sql para retornar todos os pedidos
exports.getAllOrders = function(callback) {
    db.query('SELECT * FROM `Order`', callback);
};

// query para retornar um pedido específico pelo orderId
exports.getOrderById = function(id, callback) {
    db.query('SELECT * FROM `Order` WHERE orderId = ?', [id], callback);
};

// Cria um novo pedido e seus itens
exports.createOrder = function(order, items, callback) {
    const orderSql = `
    INSERT INTO \`Order\` (orderId, value, creationDate)
    VALUES (?, ?, ?)
  `;
// Insere o pedido na tabela `Order`
  db.query(orderSql,
    [order.orderId, order.value, order.creationDate],
    (err) => {

      if (err) {
        callback(err);
        return;
      }
 // Insere os itens associados ao pedido
      const itemSql = `
        INSERT INTO items (orderId, productId, quantity, price)
        VALUES ?
      `;

      const values = items.map(i => [i.orderId, i.productId,
        i.quantity, i.price]);

      db.query(itemSql, [values], callback);

    })};

// Atualiza campos de um pedido existente 
exports.updateOrder = function(id, order, callback) {
    db.query('UPDATE `Order` SET ? WHERE orderId = ?', [order, id], callback);
};

// Deleta um pedido pelo orderId
exports.deleteOrder = function(id, callback) {
    // Primeiro, deleta os itens relacionados
    db.query('DELETE FROM items WHERE orderId = ?', [id], (err) => {
        if (err) {
            callback(err);
            return;
        }

        // Depois, deleta o pedido
        db.query('DELETE FROM `Order` WHERE orderId = ?', [id], callback);
    });
};