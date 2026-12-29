import express from "express";
import multer from "multer";
import path from "path";

const app = express();
const PORT = 3000;

// store configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null, 'uploads/')
    },
    filename: function (req,file,cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName)
    }
})

// upload middleware
const upload = multer({storage: storage});

// create upload folder if not exist
import fs from 'fs';
if(!fs.existsSync('uploads')){
    fs.mkdirSync('uploads');
}

// create routes
app.get('/', (req, res) => {
    res.send(`
        <h1></h1>
        <form method="POST" action="/upload" enctype="multipart/form-data">
            <label> Upload File : </label>
            <input type="file" name="myfile" /> <br> <br>
            <button type="submit">Upload </button>
        </form>
    `);
});

// file upload endpoint
app.post('/upload',upload.single('myfile'), (req, res) => {
    console.log(req.file);
    res.send('File uploaded successfully : ' + req.file.filename);
});

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
});
