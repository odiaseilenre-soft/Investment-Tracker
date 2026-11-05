import express from "express";
import auth from '../middlewares/authentication.js';

import {
    getCurrentUser,
    changeUserPassword
} from "../controllers/userController.js";

import {
    changePasswordValidator
} from "../Validations/validation.js";

import validateRequest from "../middlewares/validateRequest.js";

const router = express.Router();

router.get("/me", auth, getCurrentUser);

router.patch(
    "/change-password",
    auth,
    changePasswordValidator,
    validateRequest,
    changeUserPassword
);

export default router;
