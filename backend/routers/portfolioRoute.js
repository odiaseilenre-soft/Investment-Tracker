import express from 'express';
import { getPortfolioController } from '../controllers/portfolioController.js';
import auth from '../middlewares/authentication.js';

const router = express.Router();

router.post('/', auth, getPortfolioController);

export default router;