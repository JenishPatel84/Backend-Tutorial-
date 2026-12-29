import express from 'express';
import connectDB from './config/db.js';
import UserRoutes from './routes/userRoutes.js';

const app = express();

connectDB();

app.use(express.json());

app.use('/api', UserRoutes);

app.listen(3000, () => {
    console.log(`server is running on http://localhost:3000`);
});
