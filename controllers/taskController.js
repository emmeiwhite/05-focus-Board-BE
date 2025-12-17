export const createTask = (req, res) => {
  try {
    // 1. Validate fields
    const { title, description } = req.body

    //   2.
  } catch (error) {
    console.log(error.error)
    console.log('Internal Server Error')
  }
}
