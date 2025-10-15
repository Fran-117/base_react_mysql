const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MySQL
const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'crud_react_mysql'
});

conexion.connect(err => {
  if (err) {
    console.error(' Error de conexión a MySQL:', err);
    return;
  }
  console.log(' Conexión exitosa a MySQL');
});

// Ruta POST para registrar usuario
app.post('/api/usuarios', (req, res) => {
  const { nombre, email, numero } = req.body;

  // Validación básica
  if (!nombre || !email || !numero) {
    return res.status(400).json({ mensaje: ' Todos los campos son obligatorios' });
  }

  const sql = 'INSERT INTO usuarios (nombre, email, numero) VALUES (?, ?, ?)';
  conexion.query(sql, [nombre, email, numero], (err, results) => {
    if (err) {
      console.error(' Error al insertar usuario:', err);
      return res.status(500).json({ mensaje: ' Error en la base de datos' });
    }
    res.json({ mensaje: ' Cliente guardado correctamente' });
  });
});

// Ruta GET para obtener usuarios
app.get('/api/usuarios', (req, res) => {
  conexion.query('SELECT * FROM usuarios', (err, results) => {
    if (err) {
      console.error(' Error al obtener usuarios:', err);
      return res.status(500).json({ mensaje: ' Error en la base de datos' });
    }
    res.json(results);
  });
});

// Iniciar servidor
app.listen(4000, () => {
  console.log(' Servidor corriendo en el puerto 4000');
});

