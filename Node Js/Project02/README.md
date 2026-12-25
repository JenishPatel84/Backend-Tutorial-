# Project02

| Operation | Method |
|---|---|
| Create folder | `mkdir()` |
| Check existence | `existsSync()` |
| Write file | `writeFile()` |
| Read file | `readFile()` |
| Append data | `appendFile()` |
| Read folder | `readdir()` |
| Delete file | `unlink()` |
| Delete folder | `rmdir()` |

## Original Filesystem Examples

```js
import fs from 'fs';

const user = " \nName : Het , Email : Hetpatel2007@gmail.com";

fs.writeFile('user.txt', user , (err) => {
    if(err) {
        console.log('Error writing files');
        return;
    }
    console.log('user data saved successfully');
})

fs.appendFile('user.txt', user, (err) => {
    if(err){
        console.log('Error append file');
        return;
    }
    console.log('user append successfully');
    return;
});

fs.readFile('user.txt', 'utf-8', (err, data) => {
    if(err){
        console.log('Error Read file');
        return;
    }
    console.log(data);
});
console.log('other task run...');
```

<b> ** There are three ways to perform FS operations <br>
Node.js provides three common styles.</b>

```js
A. Callback-based approach
fs.writeFile('user.txt', 'Hello', (err) => {

    if (err) {
        console.log(err);
        return;
    }

    console.log("File created!");

});

B. Promise-based approach
fs.promises.writeFile('user.txt', 'Hello')
    .then(() => {
        console.log("File created!");
    })
    .catch((err) => {
        console.log(err);
    });

C. Async/await approach
async function createFile() {

    try {
        await fs.promises.writeFile('user.txt', 'Hello');

        console.log("File created!");

    } catch (err) {
        console.log(err);
    }

}

createFile();
```

## Overview

DevTrack is a Node.js practice project focused on working with the built-in
[`fs`](https://nodejs.org/api/fs.html) module. The current example uses the
Promise-based filesystem API with `async`/`await` to create a notes directory,
write a file, read its contents, and append additional data.

## Features

- Creates `storage/notes` when it does not exist
- Checks whether the notes directory exists
- Writes content to `myNotes.txt`
- Reads and displays file contents
- Appends content to the notes file
- Includes examples of common filesystem operations

## Requirements

- [Node.js](https://nodejs.org/) 18 or later
- npm

## Getting Started

1. Clone the repository and move into the project directory:

   ```bash
   git clone <repository-url>
   cd DevTrack
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the file-management example:

   ```bash
   npm start
   ```

The script creates or updates `storage/notes/myNotes.txt` and prints the
operation results to the console.

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Runs the application with Node.js |
| `npm run dev` | Runs the application with Nodemon and restarts on changes |

## Project Structure

```text
Project02/
├── server.js                 # Filesystem practice script
├── package.json              # Project metadata and npm scripts
├── storage/
│   └── notes/
│       └── myNotes.txt       # Sample notes file
└── user.txt                  # Sample user data
```

## Node.js Filesystem Styles

Node.js provides callback, Promise, and `async`/`await` approaches. This
project uses `async`/`await`:

```js
import fs from 'fs';

await fs.promises.writeFile('notes.txt', 'Hello, Node.js');
const content = await fs.promises.readFile('notes.txt', 'utf8');
console.log(content);
```

For new code, the Promise-based API is generally easier to compose and read
than nested callbacks.

## Notes

- Running the application again overwrites the existing notes file before
  appending new content.
- File and folder deletion examples are kept commented out in `server.js` to
  prevent accidental data loss.

## License

This project is available under the ISC license specified in
[`package.json`](./package.json).
