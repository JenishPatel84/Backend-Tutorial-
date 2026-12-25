const http = require("http");

const server = http.createServer((req,res) => {
    if(req.url === '/users' && req.method === 'GET'){
        const user = [
            {
                id : 101,
                name : 'Jenish'
            },
            {
                id : 102,
                name : 'Krunal'
            },
            {
                id : 201,
                name : 'Het'
            }
        ]
        res.end(JSON.stringify(user));
    }
});
server.listen(5501, () => {
    console.log(`server run on port number 5501`);
})