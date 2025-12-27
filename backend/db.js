const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Suhani2716',
  database: 'gearguard'
});

db.connect(err => {
  if (err) {
    console.error('Database has connection failed:', err);
  } else {
    console.log('MySQL connected');
  }
});

module.exports = db;
