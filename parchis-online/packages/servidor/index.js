/**En index.js, importa Sala y Jugador.
Fuera del io.on, crea un Map para guardar las salas por su código.
Dentro del connection, escucha "crearSala". Cuando llegue: creas el Jugador con socket.id, 
generas un código PAR- + 4 números, creas la Sala, la guardas en el Map, haces socket.join(codigo) 
y contestas con socket.emit("salaCreada", ...).
Pruébalo desde el script de prueba.html: emite "crearSala" con datos inventados y muestra la respuesta 
en la consola del navegador (Cmd + Option + J). */


//Importamos express, socket.io, http
const express = require("express");
const Sala = require("./Sala.js");
const Jugador = require("./Jugador.js");

//Creamos la app
const app = express();
const http = require("http").Server(app);
const io = require("socket.io")(http);
const path = require('path');

// Guardamos un puerto 
const PORT = process.env.PORT || 3000;
//Vamos a dar una respuesta cuando alguien haga una peticion como por ejemplo entrar

function respuesta(req,res){
    res.sendFile(path.join(__dirname, "prueba.html"));
}

app.get("/",respuesta);

const salas = new Map();


io.on("connection", socket =>{
    const id = socket.id
    console.log("Jugador Conectado id: " + id);
    socket.on("disconnect", mensaje =>{
    console.log("Jugador Desconectado id: " + id);
    console.log(mensaje)
    })
    socket.on("crearSala",datos =>{
        const anfitrion = new Jugador(socket.id,datos.nombreJugador);
        let codigo = generarCodigo();
        while (salas.has(codigo)){
            codigo = generarCodigo();
        }
        const sala = new Sala(codigo,datos.nombreSala,datos.maxJugadores,anfitrion);
        socket.join(codigo);
        salas.set(codigo,sala)
        console.log(salas)
        socket.emit("salaCreada", codigo);
    })
})

function generarCodigo(){
    let codigo = 'PAR-' + Math.floor(1000 + Math.random() * 9000);
    return codigo
}




//Vamos a hacer que escuche el puerto asignado y nos de mensaje por consola
http.listen(PORT, () =>{
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
})