import { Task } from '../models/Task.js'
export const createTask = async (req, res) => {
  try {
    // 1. Validate fields
    const { title } = req.body

    if (!title || title.trim() === '') {
      return res.status(400).send({ message: 'Task title is required' })
    }

    // 2. Create task with ownership from session
    const task = await Task.create({
      title: title.trim(),
      user: req.session.userId
    })

    // 3. Respond
    res.status(201).send({
      task: {
        id: task._id,
        title: task.title,
        completed: task.completed
      }
    })
  } catch (error) {
    console.log('Internal Server Error')
  }
}

export const getTasks = async (req, res) => {
  try {
    // 1. Get current user from session
    const userId = req.session.userId

    // 2. Fetch only tasks owned by this user
    await Task.find({ user: userId })
      .sort({ createdAt: -1 })
      .select('_id title completed createdAt')

    // 3. Respond
    res.status(200).send({
      tasks: tasks.map(task => ({
        id: task._id,
        title: task.title,
        completed: task.completed,
        createdAt: task.createdAt
      }))
    })
  } catch (error) {
    res.status(500).send({ message: 'Internal Server Error' })
  }
}
