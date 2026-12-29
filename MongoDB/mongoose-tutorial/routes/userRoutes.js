import express from 'express';
import { getUser, createUser, updateUserPut, updateUserPatch, deleteUser } from '../controllers/userController.js';

const router = express.Router();

router.get('/users', getUser);

router.post('/users', createUser);

router.put('/users/:id', updateUserPut);

router.patch('/users/:id', updateUserPatch);

router.delete('/users/:id', deleteUser);

export default router;