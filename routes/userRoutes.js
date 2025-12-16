import express from 'express'
import { currentUser, userLogin, userLogout, userRegister } from '../controllers/userController.js'

const router = express.Router()

router.post('/register', userRegister)
router.post('/login', userLogin)
router.get('/me', currentUser)
router.post('/logout', userLogout)

export default router
