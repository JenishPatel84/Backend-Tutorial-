import https from 'https';
/*
--fetch external Api data methods--
1) Using https module
2) Using node-fetch module
3) Using axios module
*/

https.get('https://jsonplaceholder.typicode.com/posts', (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    })

    res.on('end', () => {
        console.log(JSON.parse(data));
    }).on('error', (err) => {
        console.log('Error: ' + err.message);
    })
});

import fetch from 'node-fetch';

async function fetchDataWithNodeFetch() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        console.log("API Response:", data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
fetchDataWithNodeFetch();

import axios from 'axios';

async function fetchDataWithAxios() {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        console.log("API Response:", response.data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
fetchDataWithAxios();