import { User } from '../models/User.js'
import bcrypt from 'bcryptjs'

export const userRegister = async (req, res) => {
  try {
    // 1. Validate Payload
    const { email, passwordHash, name } = req.body

    if (!email || !passwordHash || !name) {
      return res.status(400).send({ message: 'Provide email, password, name' })
    }

    // 2. Whether email exists
    const existingUser = await User.findOne({ email })

    if (existingUser) {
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

    // Create Session
    req.session.userId = user._id

    // Respond
    res.status(201).send({
      message: 'User registered and logged in',
      user: { id: user._id, name: user.name, email: user.email }
    })
  } catch (error) {
    res.status(500).send({ message: 'Internal server error' })
  }
}

export const userLogin = (req, res) => {
  res.send({ message: 'user logged in successfully' })
}
