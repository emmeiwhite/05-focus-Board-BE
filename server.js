import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRoutes from './routes/userRoutes.js'
import session from 'express-session'

await connectDB()

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(
  session({
    name: 'connect.sid', // default, explicit for clarity
    secret: process.env.SESSION_SECRET || 'dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // true only in HTTPS (prod)
      maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
  })
)

// ROUTES
// User Routes
app.use('/api/v1/auth', userRoutes)

// health route
app.get('/', (req, res) => {
  res.send({ status: 'ok', app: 'Taskboard' })
})

// Test Session --- Route
app.get('/session-test', (req, res) => {
  if (!req.session.views) {
    req.session.views = 1
  } else {
    req.session.views += 1
  }

  res.send({
    message: 'Session working',
    views: req.session.views
  })
})

app.listen(PORT, (req, res) => {
  console.log(`Server is running on port ${PORT}`)
})
