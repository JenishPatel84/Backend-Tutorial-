import express from 'express';
import session from 'express-session';

const app = express();

app.use(session({
    secret : "mySecreatKey425",
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000*60*60,
        httpOnly: true
    }
}));

app.get('/', (req, res) => {
    res.send("<h2>welcome to the home page</h2>");

});

app.get('/login', (req, res) => {
    req.session.user = "JEnish";
    res.send("session created for user jenish");
});

// Protected route
app.get('/dashboard', (req, res) => {
    if(req.session.user) {
        res.send(`welcome to your dashboard ${req.session.user}`);
    } else {
        res.send("PLease login to access dashboard")
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if(err) {
            return res.send("Error in logging out");
        }
        res.send("You have been logged out successfully");
    });
});

app.listen(3000, () => {
    console.log(`server is running on http://localhost:3000`);
});