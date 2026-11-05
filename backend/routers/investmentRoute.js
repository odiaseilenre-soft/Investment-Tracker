import express from "express";

import {
    invest,
    getUserInvestments,
    getInvestment
} from "../controllers/investmentController.js";
import { updatePrice } from "../controllers/priceUpdateController.js";

import auth from "../middlewares/authentication.js";

const router = express.Router();

router.post("/", auth, invest);
router.get("/", auth, getUserInvestments);
router.get('/:id', auth, getInvestment);
router.patch("/update-prices", auth, updatePrice);

export default router;