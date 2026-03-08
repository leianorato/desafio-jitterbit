
// Este arquivo é responsável por criar a conexão 
// com o banco de dados MySQL.

//Importa o módulo mysql2 para conectar ao MySQL
const mysql = require('mysql2');

// Carrega variáveis de ambiente do arquivo .env
require('dotenv').config();

//parâmtros para a conexão ao banco
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

// Tenta estabelecer a conexão 
connection.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL database');
});

// Exporta a conexão para que possa ser usada em outros 
// arquivos do projeto
module.exports = connection;