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
  } catch (error) {
    console.log(error.error)
    console.log('Internal Server Error')
  }
}
