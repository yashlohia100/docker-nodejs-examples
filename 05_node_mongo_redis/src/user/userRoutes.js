import { Router } from 'express';
import { createUser, getAllUsers, getUser } from './userController.js';

export const userRouter = Router();

userRouter.route('/').get(getAllUsers).post(createUser);

userRouter.route('/:userId').get(getUser);
