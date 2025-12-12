import { User } from '../models/User.js'
import bcrypt from 'bcryptjs'

export const userRegister = async (req, res) => {
  // 1. Validate Payload
  const { email, passwordHash, name } = req.body

  if (!email || !passwordHash || !name) {
    return res.status(400).send({ message: 'Provide email, password, name' })
  }

  // 2. Whether email exists
  const existingUser = await User.findOne({ email })

  if (existingUser.length) {
    return res.status(400).send({ message: 'User with this email already exists' })
  }

  // 3. HashPassword

  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(passwordHash, salt)

  // Store user to the database
  const user = await User.create({
    email,
    passwordHash: hashedPassword,
    name
  })

  res.send({ message: 'user registered successfully', email, passwordHash, name })
}

export const userLogin = (req, res) => {
  res.send({ message: 'user logged in successfully' })
}
