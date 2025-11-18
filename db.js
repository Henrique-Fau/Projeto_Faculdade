const mysql = require('mysql');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'projCarioca',
  port: 3306
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Conectado ao MySQL!');
});

connection.run = function(sql, params, callback){
  if (typeof params == 'function'){
    callback = params;
    params = [];
  }
  this.query(sql, params, callback);
}

module.exports = connection;