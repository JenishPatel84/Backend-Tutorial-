import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const app = express();
const PORT = 3000;

// Mongodb connection
const url = "mongodb://localhost:27017";
const dbName = "studentDB";

const client = new MongoClient(url);
let db;

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

async function connectToDB() {
    await client.connect();
    console.log("Database connected");
    db = client.db(dbName);
}
// routes
app.get('/api', async (req,res) => {
    // await connectToDB();
    const data = await db.collection('students').find({}).toArray();
    res.json(data);
});

// for UI ejs rendering

app.get('/ui', async (req,res) => {
    try {
        // await connectToDB();

        const data = await db.collection('students').find({}).toArray();
        // send data to ejs template
        res.render('index', {students:data});

    } catch (error) {
        console.log(error);
        res.status(500).send("Internal server Error");
    }
});

// Add data using form
// app.post('/add-student', async (req,res) => {
//     // await connectToDB();
//     const studentData = req.body; // form data
//     const result = await db.collection('students').insertOne(studentData);
//     res.send(`<h3> Student added successfully</h3><a href="/form.html"> Go Back </a>`);
// });

app.post('/add-student', async (req, res) => {
    const { name, age, course, city } = req.body;

    if(!name || !age || !course || !city){
        return res.status(400).json({ error : 'Please enter name, age, course and city'});
    }

    const result = await db.collection("students").insertOne({name, age, course, city});
    res.status(201).json({
        message : "student added successfully",
        studentId : result.insertedId
    });
});

app.put("/update-student/:id", async (req, res) => {
    const id = req.params.id;
    const newData = req.body;

    if(!ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid student id"});
    }

    if(Object.keys(newData).length === 0){
        return res.status(400).json({ error : 'Request body cannot be empty'});
    }

    const result = await db.collection('students').replaceOne(
        {_id: new ObjectId(id)}, newData
    );

    if(result.matchedCount === 1){
        res.json({ message : "Student updated successfully"});
    } else {
        res.status(400).json({ message : "Student not found "});
    }
});

app.patch("/update-student/:id", async (req, res) => {
    const id = req.params.id;
    const updateData = req.body;

    if(!ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid student id"});
    }

    if(Object.keys(updateData).length === 0){
        return res.status(400).json({ error : 'Request body cannot be empty'});
    }

    const result = await db.collection('students').updateOne(
        {_id: new ObjectId(id)}, 
        { $set: updateData }
    );

    if(result.matchedCount === 1){
        res.json({ message : "Student updated successfully"});
    } else {
        res.status(400).json({ message : "Student not found "});
    }
});

app.delete("/delete-student/:id", async (req, res) => {
    const id = req.params.id;
    if(!ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid student id"});
    }

    const result = await db.collection('students').deleteOne(
        { _id: new ObjectId(id)}
    );

    if(result.deletedCount === 1){
        res.json({ message : "student deleted successfully "});
    } else {
        res.status(400).json({ message : "Student not found "});
    }

})

// start the server
app.listen(PORT, async () => {
    await connectToDB();
    console.log(`Server is running on http://localhost:${PORT}`);
});