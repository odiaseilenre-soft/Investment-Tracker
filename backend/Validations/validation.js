import { body } from 'express-validator';

export const registerValidator = [
    body('firstName')
        .trim()
        .notEmpty()
        .withMessage('First name is required')
        .isLength({ min: 2 })
        .withMessage('First name must be at least 2 characters'),

    body('lastName')
        .trim()
        .notEmpty()
        .withMessage('Last name is required')
        .isLength({ min: 2 })
        .withMessage('Last name must be at least 2 characters'),

    body('userName')
        .trim()
        .notEmpty()
        .withMessage('Username is required')
        .isLength({ min: 3 })
        .withMessage('Username must be at least 3 characters'),

    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),

    body('password')
        .notEmpty()
        .withMessage('Password is required')
        .isStrongPassword({
            minLength: 8,
            minLowercase: 1,
            minUppercase: 1,
            minNumbers: 1,
            minSymbols: 1
        })
        .withMessage(
            'Password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character'
        )
];

export const loginValidator = [
    body('identifier')
        .trim()
        .notEmpty()
        .withMessage('Email or username is required'),

    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

export const changePasswordValidator = [
    body('currentPassword')
        .notEmpty()
        .withMessage('Current password is required'),

    body('newPassword')
        .notEmpty()
        .withMessage('New password is required')
        .isStrongPassword({
            minLength: 8,
            minLowercase: 1,
            minUppercase: 1,
            minNumbers: 1,
            minSymbols: 1
        })
        .withMessage(
            'New password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character'
        )
];


export const updateProfileValidator = [
    body("firstName")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("First name cannot be empty")
        .isLength({ max: 50 })
        .withMessage("First name cannot exceed 50 characters"),

    body("lastName")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Last name cannot be empty")
        .isLength({ max: 50 })
        .withMessage("Last name cannot exceed 50 characters"),

    body("userName")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Username cannot be empty")
        .isLength({ min: 3, max: 30 })
        .withMessage("Username must be between 3 and 30 characters")
];

export const updatePreferencesValidator = [
    body("currency")
        .optional()
        .trim()
        .isIn(["NGN", "USD"])
        .withMessage("Currency must be NGN or USD"),

    body("market")
        .optional()
        .trim()
        .isIn(["NGX", "US"])
        .withMessage("Market must be NGX or US")
];