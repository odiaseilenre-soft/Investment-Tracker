import express from 'express';
import { 
    transaction, 
    userTransactionsController,
    transactionsByInvestmentController
} from '../controllers/transactionController.js';
import auth from '../middlewares/authentication.js'

const router = express.Router();

router.post('/', auth, transaction);
router.get('/', auth, userTransactionsController);
router.get('/:id', auth, transactionsByInvestmentController);

export default router;