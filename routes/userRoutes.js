import express from 'express'
import { currentUser, userLogin, userRegister } from '../controllers/userController.js'

const router = express.Router()

router.post('/register', userRegister)
router.post('/login', userLogin)
router.get('/me', currentUser)

export default router
