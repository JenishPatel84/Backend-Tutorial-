const http = require('http');

const tasks = require('./tasks');

const server = http.createServer((req, res) => {

    if (req.url === '/' && req.method === 'GET') {

        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');

        res.end('Welcome to DevTrack API!');

    }

    else if (req.url === '/about' && req.method === 'GET') {

        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');

        res.end('This is DevTrack Task Management API');

    }

    else if (req.url === '/tasks' && req.method === 'GET') {

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');

        res.end(JSON.stringify(tasks));

    }

    else {

        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');

        res.end(JSON.stringify({
            message: '404 - Route Not Found'
        }));

    }

});

server.listen(5501, () => {
    console.log('DevTrack server running on port 5501');
});