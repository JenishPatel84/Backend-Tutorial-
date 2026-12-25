const path = require('path');

const filePath = '\\Backend\\Project03\\internship.pdf';

console.log('-----------File Path Analyzer-------------\n');

const joinedPath = path.join(
    'Backend', 'Project03', 'internship.pdf'
);

console.log("Joined Path : ", joinedPath);

const absolutePath = path.resolve(
    'Backend', 'Project03', 'internship.pdf'
);

console.log("\n Absolute Path : ", absolutePath);

const filename = path.basename(filePath);
console.log("\n File name : ", filename);

const directory = path.dirname(filePath);
console.log("\n Directory Name : ", directory);

const extention = path.extname(filePath);
console.log("\n File Extention : ", extention);

const parsePath = path.parse(filePath);
console.log("\n Parse file path : ", parsePath);

console.log('completed');