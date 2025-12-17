export const requireAuth = (req, res, next) => {
  // 1. Check Session
  if (!req.session || !req.session.userId) {
    return res.status(404).send({ message: 'Not Authenticated' })
  }
  // 2. Allow request to continue to the route
  next()
}
