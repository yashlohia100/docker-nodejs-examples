import { Router } from 'express';
import { createUser, getAllUsers } from './userController.js';

const userRouter = Router();

userRouter.route('/').get(getAllUsers).post(createUser);

export { userRouter };
