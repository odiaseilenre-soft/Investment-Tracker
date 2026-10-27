import express from "express";
import auth from '../middlewares/authentication.js';
import { getCurrentUser } from "../controllers/userController.js";

const router = express.Router();

router.get("/me", auth, getCurrentUser);

export default router;
