// const path = require('path');

// // Example usage of path module

// console.log(__dirname); // Outputs the directory name of the current module
// console.log(__filename); // Outputs the file name of the current module

// // Importing path module functions

// const filePath = '/Users/username/Documents/file.txt';
// console.log(path.basename(filePath)); // Outputs the file name
// console.log(path.basename(filePath, '.txt')); // Outputs the file name without extension
// console.log(path.dirname(filePath)); // Outputs the directory name
// console.log(path.extname(filePath)); // Outputs the file extension

// const joinedPath = path.join('/Users/username', 'Documents', 'file.txt');
// console.log(joinedPath); // Outputs the joined path

// console.log(path.resolve('file.txt')); // Outputs the absolute path of the file

// console.log(path.parse(filePath)); // Outputs an object with root, dir, base, ext, and name properties

// Real world example

const path = require('path');
const fs = require('fs');

const filepath = path.join(__dirname, 'data', 'example.txt');

fs.mkdirSync(path.dirname(filepath), { recursive: true });
fs.writeFileSync(filepath, 'Hello, this is an example text file.');

const readFileContent = fs.readFileSync(filepath, 'utf8');
console.log(readFileContent);