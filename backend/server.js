import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import connectDB from './config/db.js'
import env from './config/env.js';
import errorHandler from './middlewares/errorHandler.js';

import authRoutes from './routers/authRoutes.js';
import userRoutes from "./routers/userRoute.js";
import investRoute from './routers/investmentRoute.js';
import transactionRoute from './routers/transactionRouter.js';
import portfolioRoute from './routers/portfolioRoute.js';

const app = express();
const port = env.PORT;

//Middleware
app.use(helmet(
    {
        crossOriginResourcePolicy: false
    }
));

app.use(cors(
    { 
        origin: env.CLIENT_URL,
        credentials: true
     }
));

app.use(morgan('dev'));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Base route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Financial tracker API is running successfully' 
    });
});

// Routes
app.use('/api/auth', authRoutes);
app.use("/api/users", userRoutes);
app.use('/api/investments', investRoute);
app.use('/api/transaction', transactionRoute);
app.use('/api/portfolio', portfolioRoute);

// Global error handling
app.use(errorHandler);

const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
    });
    } catch (error) {
        console.error('Fail to start MongoDB', error.message);
        process.exit(1);
    }
}

startServer();