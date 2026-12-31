import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
app.use(express.json());

// connect mongodb

mongoose.connect('mongodb://localhost:27017/jwtDB')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err))

// user schema

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String
});
const User = mongoose.model('User', userSchema);

// sign up route

app.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    const exist = await User.findOne({ email });
    if (!exist) {
        return res.status(400).json({ message: 'user already exist' });
    }

    const hashedPassowrd = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hashedPassowrd });

    res.json({ message: 'User created successfully' });
});

// Login api

app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return res.json({ message: "user not found " });
    }

    const match = bcrypt.compare(password, user.password);
    if (!match) {
        return res.json({ message: "Invalid credentials " });
    }

    // generate JWt
    const token = jwt.sign({ id: user._id }, "jenishPatel123", {
        expiresIn: '1h'
    });

    res.json({ messgae: "Login ", token });
});

// Middleware to verify to token

const auth = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.json({ message: 'No token provided' });
    }

    try {
        const data = jwt.verify(token, "jenishPatel123");
        req.userId = data.id;
        next();
    } catch (err) {
        return res.json({ message: "Invalid token" });
    }
}

//protected route
app.get('/profile', auth, async (req, res) => {
    const user = await User.findById(req.userId).select('-password');
    res.json({ msg : "Profile Loaded", user});
});

app.listen(3000, () => {
    console.log(`server is running on http://localhost:3000`)
});