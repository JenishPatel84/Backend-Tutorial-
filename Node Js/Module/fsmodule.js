const fs = require('fs');

fs.readFile('test.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log('File contents:', data);
})

fs.readFileSync('test.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file synchronously:', err);
        return;
    }
    console.log('File contents:', data);
});

fs.writeFile('output.txt', 'Node js is working', 'utf8', (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }
    console.log('File written successfully.');
});

fs.appendFile('output.txt', '\nAppending new content.', 'utf8', (err) => {
    if (err) {
        console.error('Error appending to file:', err);
        return;
    }
    console.log('Content appended successfully.');
});

fs.unlink('data.txt', (err) => {
    if (err) {
        console.error('Error deleting file:', err);
        return;
    }
    console.log('File deleted successfully.');
});

fs.rename('output.txt', 'renamed_output.txt', (err) => {
    if (err) {
        console.error('Error renaming file:', err);
        return;
    }
    console.log('File renamed successfully.');
});