# Manage Orders API

API  em Node.js, Express e MySQL para gerenciar pedidos e seus itens.

## Tecnologias

- Node.js
- Express
- MySQL


## Pré-requisitos

- Node.js instalado
- MySQL instalado

## Configuração do projeto

1. Clone o repositório:

git clone https://github.com/leianorato/desafio-jitterbit.git


2. Instale as dependências:

`npm install`

3. Crie um arquivo .env na raiz com as variáveis de ambiente:

DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=nome_do_banco
PORT=3000

Dica: você pode renomear .env.example para .env e preencher com seus dados

4. Crie o banco de dados e as tabelas Order e items:


CREATE TABLE `Order` (
  orderId VARCHAR(50) NOT NULL PRIMARY KEY,
  value DECIMAL(10,2),
  creationDate DATETIME
);

CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  orderId VARCHAR(50),
  productId VARCHAR(50),
  quantity INT,
  price DECIMAL(10,2),
  FOREIGN KEY (orderId) REFERENCES `Order`(orderId) ON DELETE CASCADE
);

## Rodando a aplicação

`npm run dev`