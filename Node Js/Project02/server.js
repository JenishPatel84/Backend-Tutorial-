import fs from 'fs';

const folder = './storage/notes';
const file = './storage/notes/myNotes.txt';

async function fileManager(){

    try {
        // 1. create folder
        await fs.promises.mkdir(folder, { recursive : true });
        console.log('folder created');

        // 2. check path exists
        if(fs.existsSync(folder)) {
            console.log('Folder exists');
        } else {
            console.log('Folder does not exist');
        }

        // 3. Write File
        await fs.promises.writeFile(file, 'Learning node js file system module');
        console.log('File created and Data written');

        // 4. Read File
        const data = await fs.promises.readFile(file, 'utf8');
        console.log('\n file content : ');
        console.log(data);

        // 5. Append file
        await fs.promises.appendFile(file, 'Learning read, write and append operation');
        console.log('Data appended');

        // 6. Read updated content
        const updatedata = await fs.promises.readFile(file, 'utf8');
        console.log('\n updatefile content : ');
        console.log(data);

        // 7. Delete file
        // await fs.promises.unlink(file);
        // console.log('File deleted');

        // // 8. Delete folder
        // await fs.promises.rmdir(folder);
        // console.log('folder deleted');

    } catch (error) {
        console.log("Error : ", error.message);
    }
}
fileManager();
