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

// PATCH REQUEST WITH QUERY-PARAMS:
export const updateTask = async (req, res) => {
  try {
    // 1. Extract inputs
    const { id } = req.params
    const { title, completed } = req.body
    const userId = req.session.userId

    // 2. Find task owned by this user
    const task = await Task.findOne({ _id: id, user: userId })

    if (!task) {
      return res.status(404).send({ message: 'Task not found' })
    }

    // 3. Apply allowed updates only
    if (title !== undefined) {
      task.title = title.trim()
    }

    if (completed !== undefined) {
      task.completed = completed
    }

    // 4. Save changes
    await task.save()

    // 5. Respond
    res.status(200).send({
      task: {
        id: task._id,
        title: task.title,
        completed: task.completed,
        updatedAt: task.updatedAt
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).send({ message: 'Internal server error' })
  }
}

export const deleteTask = async (req, res) => {
  try {
    // 1. Extract intputs
    const { id } = req.params
    const userId = req.session.userId

    // 2. Find and delete task owned by this user
    const task = await Task.findOneAndDelete({
      _id: id,
      user: userId
    })

    if (!task) {
      return res.status(404).send({ message: 'Task not found' })
    }
    // 3. Respond
    res.status(200).send({
      message: 'Task deleted successfully'
    })
  } catch (error) {
    res.status(500).send({ message: 'Internal server error' })
  }
}
