const express = require("express");
const app = express();
const mysql = require('mysql');

const cors =require('cors');

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'workers_crud'
});

app.post('/create', (req, ans) => {
    const name =req.body.name;
    const year =req.body.year;
    const country =req.body.country;
    const post =req.body.post;
    const yearWork =req.body.yearWork;

    db.query('INSERT INTO workers(name,year,country,post,yearwork) VALUES(?,?,?,?,?)', [name,year,country,post,yearWork],
        (err,result) => {
            if(err){
                console.log(err);
            }else{
                ans.send('Empleado registrado con exito');
            }
        }
    );
});

app.delete('/delete/:id', (req, ans) => {
    const { id } = req.params;

    db.query('DELETE FROM workers WHERE id=?', [id], (err, result) => {
        if (err) console.log(err);
        else ans.send('Empleado eliminado con éxito');
    });
});

app.put('/update', (req, ans) => {
    const { id, name, year, country, post, yearWork } = req.body;

    db.query(
        'UPDATE workers SET name=?, year=?, country=?, post=?, yearwork=? WHERE id=?',
        [name, year, country, post, yearWork, id],
        (err, result) => {
            if (err) {
                console.log(err);
                ans.status(500).send('Error actualizando el empleado');
            } else {
                ans.send('Empleado actualizado con éxito');
            }
        }
    );
});



app.get('/workers', (req, ans) => {

    db.query('SELECT * FROM workers',
        (err,result) => {
            if(err){
                console.log(err);
            }else{
                ans.send(result);
            }
        }
    );
});



app.listen(5174, () => {
    console.log('Corriendo en el puerto 5174')
})