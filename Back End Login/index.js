import express from 'express';
import cors from 'cors';
import userRoutes from './Routes/userRoutes.js';
import './db.js';

const app = express();
const port = 8000;

app.use(express.json());
app.use(cors());

app.use('/api/users', userRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
