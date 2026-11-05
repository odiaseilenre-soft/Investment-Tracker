import { validationResult } from "express-validator";
import AppError from "../utils/AppError.js";

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const messages = errors.array().map(error => error.msg);

        throw new AppError(messages.join(", "), 400);
    }

    next();
};

export default validateRequest;