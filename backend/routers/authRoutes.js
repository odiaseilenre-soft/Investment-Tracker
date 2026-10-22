import express from 'express';

import { 
    register,
    login,
    refresh,
    logout,
    logoutAll,
    verifyEmailAddress
 } from '../controllers/authController.js';
import { registerValidator, loginValidator } from '../Validations/validation.js';

 const router = express.Router();

 router.post('/register', registerValidator, register);

 router.post('/verify-email', verifyEmailAddress);

 router.post('/login', loginValidator, login);

 router.post('/refresh', refresh);

 router.post('/logout', logout);

 router.post('/logout-all', logoutAll);

 export default router;