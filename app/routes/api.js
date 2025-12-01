/*
Nagy Imre, 2025. 12. 01.
Szoft II/E
*/

import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';

import LandController from '../controllers/landController.js';
import OwnerController from '../controllers/ownerController.js';
 
// router.post('/register', AuthController.register)
// router.post('/login', AuthController.login)
// router.get('/users', [verifyToken], UserController.index)
// router.get('/users/:id', [verifyToken], UserController.show)
// router.put('/users/:id/password', [verifyToken], UserController.updatePassword)

router.get('/lands', LandController.index)
router.post('/lands', LandController.store)
router.put('/lands/:id', LandController.update)
router.delete('/lands/:id', LandController.destroy)

router.get('/owners', OwnerController.index)
router.post('/owners', OwnerController.store)
router.put('/owners/:id', OwnerController.update)
router.delete('/owners/:id', OwnerController.destroy)

export default router
