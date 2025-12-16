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

export const userLogin = async (req, res) => {
  try {
    // 1. Validate payload
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).send({ message: 'Provide email and password' })
    }

    // 2. Find user by email
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(401).send({ message: 'Invalid credentials' })
    }

    // 3. Compare password
    const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash)

    if (!isPasswordCorrect) {
      return res.status(401).send({ message: 'Invalid credentials' })
    }

    // 4. Create session
    req.session.userId = user._id

    // 5. Respond
    res.status(200).send({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).send({ message: 'Internal server error' })
  }
}

export const currentUser = async (req, res) => {
  try {
    //1. Check if session exists
    const userId = req.session.userId
    if (!userId) {
      return res.status(401).send({ message: 'Not authenticated' })
    }

    // 2. Find user by session userId
    const user = await User.findById(userId).select('_id name email')
    if (!user) {
      // Session exists but user was deleted
      return res.status(401).send({ message: 'Not authenticated' })
    }

    //   3. Respond with user
    res.status(200).send({
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).send({ message: 'Internal server error' })
  }
}

export const userLogout = async (req, res) => {
  try {
    // 1. Destroy the session
    req.session.destroy(err => {
      if (err) {
        res.status(500).send({ message: 'Failed to logout' })
      }

      // 2. Clear cookie
      res.clearCookie('connect.sid')

      // 3. Respond
      res.status(200).send({ message: 'Logged out successfully' })
    })
  } catch (error) {
    res.status(500).send({ message: 'Internal server error' })
  }
}
