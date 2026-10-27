import express from 'express';
import { transaction } from '../controllers/transactionController.js';
import auth from '../middlewares/authentication.js'

const router = express.Router();

router.post('/', auth, transaction);

export default router;