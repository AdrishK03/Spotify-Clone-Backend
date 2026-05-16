import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.routes.js';
import musicRoutes from './routes/music.routes.js';
import ApiResponse from './utils/ApiResponse.js';
    
const app = express();

// Middleware   
app.use(express.json({limit:'16kb'})); 
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
}));

app.use("/api/auth",authRoutes)
app.use("/api/music",musicRoutes)

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    if (process.env.NODE_ENV !== 'production') {
        console.error(err);
    }

    res.status(statusCode).json(
        new ApiResponse(statusCode, null, message, false)
    );
});

export default app;
