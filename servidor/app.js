const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')

const app = express()
app.use(cors()); //Permite que React se comunique con el servidor
app.use(express.json()); //Permite recibir datos en formato JSON


//Establece conexión a mysql
const conexion = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password: '',
    database: 'crud_react_mysql'
})

conexion.connect(err => {
    if (err){
        console.error('Error de conexion a Mysql ', err);
        return;
    }
    console.log('Conexion exitosa a Mysql');
});


app.post('/api/usuarios', (req, res) => {
    const {nombre, apellido, email} = req.body;
    const sql = 'INSERT INTO usuarios (nombre, apellido, email) VALUES (?, ?, ?)';
    conexion.query(sql, [nombre, apellido, email], (err, results) => {
        if (err){
            console.error('Error al insertar usuario ', err);
            return res.status(500).send('Error en la base de datos');
        }
        res.json(resultados);
    });
});

//Ruta para obtener los usuarios
app.get('/api/usuarios', (req, res) => {
    conexion.query('SELECT * FROM usuarios', (err, results) => {
        if (err){
            console.error('Error al obtener usuarios ', err);
            return res.status(500).send('Error en la base de datos');
        }
        res.json(resultados);
    });
});

//Ruta para iniciar el servidor

app.listen(4000, () => {
    console.log('Servidor corriendo en el puerto 4000');
});

