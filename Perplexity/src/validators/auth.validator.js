import { body, validationResult } from "express-validator";


export function validate(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    next();
}


export const registerValidator = [
    body("username")
        .isString().withMessage("Username must be a string")
        .trim()
        .matches(/^[a-zA-Z0-9_]+$/).withMessage("Username can only contain letters, numbers, and underscores")
        .notEmpty().withMessage("Username is required"),
    body("email")
        .notEmpty().withMessage("Email is required")
        .isString().withMessage("Email must be a string")
        .trim()
        .isEmail().withMessage("A valid email is required"),
    body("password")
        .isString().withMessage("Password must be a string")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long"),

    validate
];

export const loginValidator = [
    body("email")
        .notEmpty().withMessage("Email is required")
        .isString().withMessage("Email must be a string")
        .trim()
        .isEmail().withMessage("A valid email is required"),
    body("password")
        .notEmpty().withMessage("Password is required")
        .isString().withMessage("Password must be a string"),
    validate
];