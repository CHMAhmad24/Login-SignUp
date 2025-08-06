import { check, validationResult } from 'express-validator';

export const validateUser = [
    check('Fname', 'FName is required.').notEmpty().trim(),
    check('Lname', 'LName is required.').notEmpty().trim(),
    check('email', 'Email is required.').notEmpty().isEmail().withMessage('Invalid Email').trim(),
    check('password', 'Password is required').notEmpty().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

export const isValidated = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    next();
};
