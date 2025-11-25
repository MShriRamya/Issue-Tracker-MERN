import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import issuesRouter from './routes/issueRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/issuetracker');

app.use('/api/issues', issuesRouter);

app.listen(5000, () => console.log('Server started on port 5000'));
