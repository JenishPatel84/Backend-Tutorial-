import http from 'http';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import './loadEnv.js';
const PORT = Number(process.env.PORT || 3001);

// console.log(uuidv4())
let urls = fs.existsSync('urls.json')
    ? JSON.parse(fs.readFileSync('urls.json', 'utf8'))
    : {};
// function to save url to a file
function saveUrl() {
    fs.writeFileSync('urls.json', JSON.stringify(urls, null, 2));
}

const server = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === '/shorten') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const { originalUrl } = JSON.parse(body);
                if (!originalUrl) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Original Url required' }));
                    return;
                }

                const shortId = uuidv4().slice(0,8);
                urls[shortId] = originalUrl;
                saveUrl();
                res.writeHead(201, {'content-type': "application/json"});
                res.end(JSON.stringify({shortUrl : `http://localhost:${PORT}/${shortId}`}))
            } catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Internal Server Error' }));
            }
        });
    } else if(req.method === 'GET') {
        const shortId = new URL(req.url, `http://localhost:${PORT}`).pathname.slice(1);
        if(urls[shortId]){
            res.writeHead(302, { location : urls[shortId]});
            res.end();
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Url not found' }));
        }
    } else {
        res.writeHead(404, { "content-type" : "application/json"});
        res.end(JSON.stringify({ error: 'not found' }));
    }
});

server.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
})