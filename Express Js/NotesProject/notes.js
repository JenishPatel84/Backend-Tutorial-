import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

let notes = [];

// Get all notes
app.get('/notes', (req, res) => {
    res.json({
        success: true,
        data: notes
    });
});

// Add a new note
app.post('/notes', (req,res) => {
    const { title, content } = req.body;
    const newNote = {
        id: notes.length + 1,
        title,
        content
    }
    notes.push(newNote);
    res.status(201).json({
        success: true,
        message : 'Notes added successfully',
        data : newNote
    });
});

// Get a specific Note
app.get('/notes/:id', (req, res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if(!note){
        return res.status(404).json({
            success: false,
            message: 'Note not found'
        })
    }
    res.json({
        success: true,
        data : note
    });
});

// Update a Note
app.put('/notes/:id', (req,res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if(!note){
        return res.status(404).json({
            success: false,
            message: 'Note not found'
        })
    }
    const { title, content } = req.body;
    note.title = title || note.title;
    note.content = content || note.content;
    res.json({
        success: true,
        message: "Note Updated successfully",
        data : note
    });
});

// Delete Notes
app.delete('/notes/:id', (req,res) => {
    const noteIndex = notes.find(n => n.id === parseInt(req.params.id));
    if(noteIndex === -1){
        return res.status(404).json({
            success: false,
            message: 'Note not found'
        })
    }
    const deleted = notes.splice(noteIndex,1);
    res.json({
        success: true,
        message: "Note Updated successfully",
        data : deleted
    });
});

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
})