create database if not exists projCarioca;
use projCarioca;

CREATE TABLE if not exists carros(
  id INT PRIMARY KEY AUTO_INCREMENT,
  modelo VARCHAR(100) not null,
  marca VARCHAR(100) not null,
  ano int not null
);

CREATE TABLE if not exists cliente (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome varchar(100) not null,
  idade int not null,
  email varchar(100) not null,
  cpf char(14) not null unique,
  data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO carros (modelo, marca, ano) VALUES ('Skyline R34', 'Nissan', 2000);
INSERT INTO carros (modelo, marca, ano) VALUES ('NSX', 'Honda', 2025);
INSERT INTO carros (modelo, marca, ano) VALUES ('Supra', 'Toyota', 2002);
INSERT INTO carros (modelo, marca, ano) VALUES ('Lancer', 'Mitsubishi', 2014);

INSERT INTO cliente (nome, idade, email, cpf) VALUES ('Gabriel Dezerto', 18, 'gabriel@gmail.com', '287.419.650-06');
INSERT INTO cliente (nome, idade, email, cpf) VALUES ('Henrique Faustino', 19, 'henrique@gmail.com', '918.350.284-90');
INSERT INTO cliente (nome, idade, email, cpf) VALUES ('Roberto Nazário', 38, 'roberto@gmail.com', '045.762.918-07');
INSERT INTO cliente (nome, idade, email, cpf) VALUES ('Marcela Braga', 26, 'marcela@gmail.com', '603.594.821-40');

SELECT * FROM cliente;
SELECT * FROM carros;

SELECT * FROM cliente WHERE idade >= 18;
SELECT * FROM carros WHERE ano > 2000;
