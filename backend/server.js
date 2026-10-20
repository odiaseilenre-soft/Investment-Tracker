import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import connectDB from './config/db.js'
import env from './config/env.js';
import errorHandler from './middlewares/errorHandler.js';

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

app.use(errorHandler);

const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`Server runnning on port ${port}`);
    });
    } catch (error) {
        console.error('Fail to start MongoDB', error.message);
        process.exit(1);
    }
}

startServer();