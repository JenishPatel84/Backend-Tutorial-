const https = require('https');
const fs = require('fs');

const options = {
    key : fs.readFileSync('key.pem'),
    cert : fs.readFileSync('cert.pem')
};

const server = https.createServer(options, (req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write('<h1>Welcome to the HTTPS server!</h1>');
    res.end('Hello, HTTPS!');
});

server.listen(3000, () => {
    console.log('HTTPS server running on port 3000');
})