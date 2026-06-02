const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '!Avery2018',
  database: 'bjj_app',
});

db.connect((err) => {
  if (err) {
    console.log('Database connection failed');
    console.log(err);
    return;
  }

  console.log('Connected to MySQL');
});

module.exports = db;