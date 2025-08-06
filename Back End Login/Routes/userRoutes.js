import express from 'express';
import { signup } from '../Controllers/signup.js';
import { login } from '../Controllers/login.js';
import { validateUser, isValidated } from '../MiddleWares/validator.js';

const router = express.Router();

router.post('/s', validateUser, isValidated, signup);
router.post('/l', login); // no validation here for simplicity

export default router;
