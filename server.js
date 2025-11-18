const express = require('express');
const cors = require('cors');
const path = require('path');
const bd = require('./db'); 
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

//Rotas -------------------------------------------------------------------------------------
//Rota raíz 
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
  console.log("GET /")
});

//Rota carros
app.get('/carros', (req, res) => {
  res.sendFile(path.join(__dirname, 'carros', 'index.html'));
  console.log("GET /carros")
});

//Rota clientes
app.get('/clientes', (req, res) => {
  res.sendFile(path.join(__dirname, 'clientes', 'index.html'));
  console.log("GET /clientes")
});

//Rotas API - Carros --------------------------------------------------------------------------
//Rota para exibir a tabela de carros
app.get('/api/carros', (req, res) => {
  console.log("GET /api/carros");

  bd.run('SELECT * FROM carros', (err, results) => {
    if (err) {
      console.error("Erro ao buscar tabela de carros: ", err);
      return res.status(500).json({ erro: err.message });
    }
    console.log("Tabela de carros encontrada!");
    res.json(results);
  });
});

app.get('/api/carros/:id', (req, res) => {
  console.log("GET /api/carros/:id");
  const { id } = req.params;

  bd.run('SELECT * FROM carros WHERE id=?', [id], 
    function(err, results) {
      if (err) {
        console.error("Erro ao buscar carro: ", err);
        return res.status(500).json({ erro: err.message });
      }

      // Verificar se encontrou o carro
      if (!results || results.length === 0) {
        return res.status(404).json({ erro: 'Carro não encontrado!' });
      }

      console.log("Carro encontrado!");
      res.json(results[0]);
    }
  );
});

//Rota para adicionar um novo carro
app.post('/api/carros', (req, res) => {
  console.log("POST /api/carros");
  const { modelo, marca, ano } = req.body;

  if (!modelo || !marca || !ano) {
    return res.status(400).json({ erro: "Existem campos vazios!! Preencha todos." });
  }

  bd.run('INSERT INTO carros (modelo, marca, ano) VALUES (?, ?, ?)', [modelo, marca, ano],
    function(err, results) {
      if (err) {
        console.error("Erro ao adicionar um novo carro: ", err);
        return res.status(500).json({ erro: err.message });
      }
      console.log("Carro adicionado com sucesso!!");

      res.status(201).json({
        id: results.insertId,
        modelo, 
        marca,
        ano
      });
    }
  );
});

//Rota para atualizar(editar) algum carro
app.put('/api/carros/:id', (req, res) => {
  console.log("PUT /api/carros");
  const { id } = req.params;
  const { modelo, marca, ano } = req.body;

  if (!modelo || !marca || !ano) {
    return res.status(400).json({ erro: "Existem campos vazios!! Preencha todos." });
  }

  bd.run('UPDATE carros SET modelo=?, marca=?, ano=? WHERE id=?', [modelo, marca, ano, id],
    function(err, results) {
      if (err) {
        console.error(`Erro ao editar o carro ${modelo}!!!`);
        return res.status(500).json({ erro: err.message });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({ erro: 'Carro não encontrado!' });
      }

      res.json({ message: 'Carro atualizado com sucesso!!' });
    }
  );
});

//Rota para excluir algum carro
app.delete('/api/carros/:id', (req, res) => {
  console.log("DELETE /api/carros");
  const { id } = req.params;

  bd.run('DELETE FROM carros WHERE id=?', [id], 
    function(err, results) {
      if (err) {
        console.error("Erro ao deletar carro: ", err);
        return res.status(500).json({ erro: err.message });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({ erro: 'Carro não encontrado!' });
      }

      console.log(`Carro ${id} excluído com sucesso!!`);
      res.json({ message: 'Carro excluído com sucesso!' });
    }
  );
});

//Rotas API - Clientes --------------------------------------------------------------------------
//Rota para exibir a tabela de clientes
app.get('/api/clientes', (req, res) => {
  console.log("GET /api/clientes");

  bd.run('SELECT * FROM cliente', (err, results) => {
    if (err) {
      console.error("Erro ao buscar tabela de clientes: ", err);
      return res.status(500).json({ erro: err.message });
    }
    console.log("Tabela de clientes encontrada!");
    res.json(results);
  });
});

app.get('/api/clientes/:id', (req, res) => {
  console.log("GET /api/clientes/:id");
  const { id } = req.params;

  bd.run('SELECT * FROM cliente WHERE id=?', [id], 
    function(err, results) {
      if (err) {
        console.error("Erro ao buscar cliente: ", err);
        return res.status(500).json({ erro: err.message });
      }

      // Verificar se encontrou o cliente
      if (!results || results.length === 0) {
        return res.status(404).json({ erro: 'Cliente não encontrado!' });
      }

      console.log("Cliente encontrado!");
      res.json(results[0]);
    }
  );
});

//Rota para adicionar um novo cliente
app.post('/api/clientes', (req, res) => {
  console.log("POST /api/clientes");
  const { nome, idade, email, cpf } = req.body;

  if (!nome || !idade || !email || !cpf) {
    return res.status(400).json({ erro: "Existem campos vazios!! Preencha todos." });
  }

  bd.run('INSERT INTO cliente (nome, idade, email, cpf) VALUES (?, ?, ?, ?)', [nome, idade, email, cpf],
    function(err, results) {
      if (err) {
        console.error("Erro ao adicionar um novo cliente: ", err);
        // Verificar se é erro de CPF duplicado
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ erro: "CPF já cadastrado!" });
        }
        return res.status(500).json({ erro: err.message });
      }
      console.log("Cliente adicionado com sucesso!!");

      res.status(201).json({
        id: results.insertId,
        nome, 
        idade,
        email,
        cpf
      });
    }
  );
});

//Rota para atualizar(editar) algum cliente
app.put('/api/clientes/:id', (req, res) => {
  console.log("PUT /api/clientes");
  const { id } = req.params;
  const { nome, idade, email, cpf } = req.body;

  if (!nome || !idade || !email || !cpf) {
    return res.status(400).json({ erro: "Existem campos vazios!! Preencha todos." });
  }

  bd.run('UPDATE cliente SET nome=?, idade=?, email=?, cpf=? WHERE id=?', [nome, idade, email, cpf, id],
    function(err, results) {
      if (err) {
        console.error(`Erro ao editar o cliente ${nome}!!!`);
        // Verificar se é erro de CPF duplicado
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ erro: "CPF já cadastrado!" });
        }
        return res.status(500).json({ erro: err.message });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({ erro: 'Cliente não encontrado!' });
      }

      res.json({ message: 'Dados do cliente atualizados com sucesso!!' });
    }
  );
});

//Rota para excluir algum cliente
app.delete('/api/clientes/:id', (req, res) => {
  console.log("DELETE /api/clientes");
  const { id } = req.params;

  bd.run('DELETE FROM cliente WHERE id=?', [id], 
    function(err, results) {
      if (err) {
        console.error("Erro ao deletar cliente: ", err);
        return res.status(500).json({ erro: err.message });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({ erro: 'Cliente não encontrado!' });
      }

      console.log(`Cliente ${id} excluído com sucesso!!`);
      res.json({ message: 'Cliente excluído com sucesso!' });
    }
  );
});



// Tratamento de erro para rotas não encontradas
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// Tratamento de erros gerais
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

app.listen(port, () => {
  console.log(`Servidor rodando em: http://localhost:${port}`);
});
