import express from 'express';
import { invest } from '../controllers/investmentController.js';
import auth from '../middlewares/authentication.js';

const router = express.Router();

router.post('/', auth,invest);

export default router;