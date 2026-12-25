// Basic get api data using Node.js

const http = require('http');

const userData = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        age: 30
    },
    {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        age: 25
    },
    {
        id: 3,
        name: 'Alice Johnson',
        email: 'alice.johnson@example.com',
        age: 28
    }
];

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify(userData));
    res.end();
});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});