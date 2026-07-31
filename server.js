const http = require('http');

//Definimos el puerto y la dirección IP
const hostname = '127.0.0.1';
const port = 3000;

//Creamos el servidor 
const server = http.createServer((req, res) => {
    //Configuramos la cabecera de la respuesta HTTP (Código 200: OK, tipo de contenido: texto plano)
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    //Enviamos la respuesta al cliente
    res.end('¡Hola desde mi primer servidor en Node.js!\n');
});

//Ponemos a escuchar el servidor en el puerto indicado
server.listen(port, hostname, () => {
    console.log(`Servidor corriendo en http://${hostname}:${port}/`);
});