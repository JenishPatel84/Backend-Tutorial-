import express from 'express';
const app = express();
const port = 3000;

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Dummy data for demonstration purposes

let blogs = [
    {
        id: 1,
        title: 'First Blog Post',
        content: 'This is the content of the first blog post.',
        author: 'Admin',
    },
    {
        id: 2,
        title: 'Second Blog Post',
        content: 'This is the content of the second blog post.',
        author: 'User',
    },
    {
        id: 3,
        title: 'Third Blog Post',
        content: 'This is the content of the third blog post.',
        author: 'Admin',
    }
];

// Routes
app.get('/', (req,res) => {
    res.render('home', { title : 'Home Blog'});
});

app.get('/blogs', (req, res) => {
    res.render('blog', { blogs });
});

app.get('/blogs/:id', (req, res) => {
    const blogId = parseInt(req.params.id);
    const blog = blogs.find(b => b.id === blogId);

    if (!blog) {
        return res.status(404).render('error', { title: 'Blog Not Found' });
    }

    res.render('blogDetails', { blog, title: blog.title });
});

app.get('/add-blog', (req, res) => {
    res.render('addBlog', { title: 'Add a Blog' });
});

app.post('/add-blog', (req, res) => {
    const { title, content, author } = req.body;

    if (!title?.trim() || !content?.trim() || !author?.trim()) {
        return res.status(400).render('error', { title: 'Title, author, and content are required' });
    }

    blogs.push({
        id: blogs.length + 1,
        title: title.trim(),
        content: content.trim(),
        author: author.trim()
    });
    res.redirect('/blogs');
});

// Delete blog admin only
app.post('/delete/:id', (req, res) => {
    const blogId = parseInt(req.params.id);

    if (Number.isNaN(blogId) || !blogs.some(blog => blog.id === blogId)) {
        return res.status(404).render('error', { title: 'Blog Not Found' });
    }

    blogs = blogs.filter(b => b.id !== blogId);
    res.redirect('/blogs');
});

// 404 Page
app.use((req, res) => {
    res.status(404).render('error', { title: '404 - Page Not Found' });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});