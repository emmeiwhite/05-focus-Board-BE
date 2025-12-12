import { User } from '../models/User.js'

export const userRegister = (req, res) => {
  // 1. Validate Payload
  const { email, passwordHash, name } = req.body

  if (!email || !passwordHash || !name) {
    return res.status(400).send({ message: 'Provide email, password, name' })
  }

  res.send({ message: 'user registered successfully', email, passwordHash, name })
}

export const userLogin = (req, res) => {
  res.send({ message: 'user logged in successfully' })
}
