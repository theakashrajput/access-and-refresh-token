import express from 'express';
import authRoutes from './routes/auth.routes.js';
import noteRoutes from './routes/note.routes.js';
import errorHandler from './middlewares/errorHandling.middleware.js';
import { authMiddleware } from './middlewares/auth.middleware.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
app.get('/api/', authMiddleware, (req, res) => {
    res.send('Hello World!');
})

app.use(errorHandler);

export default app;