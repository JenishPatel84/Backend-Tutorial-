const http = require('http');

// create basic server

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'content-type': 'text/html'});
//     res.write("<h1>Hello World</h1>");
//     res.end("This is my first server");
// });

const server = http.createServer((req, res) => {
    if(req.url === '/') {
        res.writeHead(200, {'content-type' : 'text/plain'});
        res.write("Welcome to Home Page");
        res.write(JSON.stringify({name: "Jenish", age: 19}));
        res.end("This is about Home page");
    } else if(req.url === '/about') {
        res.writeHead(200, {'content-type' : 'text/plain'});
        res.write("Welcome to About Page\n");
        res.write(JSON.stringify({name: "Rahul", age: 19}));
        res.end("This is about About page");
    } else {
        res.writeHead(404, {'content-type' : 'text/plain'});
        res.write("404 Not Found");
        res.end("This page does not exist");
    }
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
})
