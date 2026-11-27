import express from "express";
import auth from '../middlewares/authentication.js';

import {
    getCurrentUser,
    changeUserPassword,
    updateProfile,
    updatePreferences
} from "../controllers/userController.js";

import {
    changePasswordValidator,
    updateProfileValidator,
    updatePreferencesValidator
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

router.patch(
    "/update-profile",
    auth,
    updateProfileValidator,
    validateRequest,
    updateProfile
);

router.patch(
    "/update-preferences",
    auth,
    updatePreferencesValidator,
    validateRequest,
    updatePreferences
);

export default router;
