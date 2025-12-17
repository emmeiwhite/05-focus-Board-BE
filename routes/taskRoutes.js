import express from 'express'
import { requireAuth } from '../middlewares/requireAuth.js'
import { createTask } from '../controllers/taskController.js'

const router = express.Router()

// 2. CRUD Operations on Tasks

router.post('/tasks', requireAuth, createTask)
router.get('/tasks', requireAuth, getTasks)

export default router
