import express from 'express'
import { requireAuth } from '../middlewares/requireAuth.js'
import { createTask, deleteTask } from '../controllers/taskController.js'

const router = express.Router()

// 2. CRUD Operations on Tasks

router.post('/tasks', requireAuth, createTask)
router.get('/tasks', requireAuth, getTasks)
// 3. PATCH For the first time we bring query-parameters
router.patch('/tasks/:id', requireAuth, updateTask)
// 4. Delete
router.delete('/tasks/:id', requireAuth, deleteTask)

export default router
