// function greet(name, callback) {
//     console.log(`Hello, ${name}!`);
//     if (callback) {
//         callback();
//     }
// }

// function callme() {
//     console.log('This is a callback function.');
// }

// greet('Alice', callme);

const fs = require('fs');

// fs.readFile('example.txt', 'utf8', function(err, data) {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log('File content:', data);
// });

// fs.readFile('example.txt', 'utf8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     fs.readFile('example1.txt', 'utf8', (err2, data2) => {
//         if (err2) {
//             console.error('Error reading file:', err2);
//             return;
//         }
//         fs.readFile('data.txt', 'utf8', (err3, data3) => {
//             if (err3) {
//                 console.error('Error reading file:', err3);
//                 return;
//             }
//             console.log('File content 1:', data);
//             console.log('File content 2:', data2);
//             console.log('File content 3:', data3);
//         });
//     });
// });

// How to avoid callback hell using Promises and async/await

async function readFiles() {
    try {
        const data1 = await fs.promises.readFile('example.txt', 'utf8');
        const data2 = await fs.promises.readFile('example1.txt', 'utf8');
        const data3 = await fs.promises.readFile('data.txt', 'utf8');
        console.log('File content 1:', data1);
        console.log('File content 2:', data2);
        console.log('File content 3:', data3);
    } catch (err) {
        console.error('Error reading file:', err);
    }
}

readFiles();