import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRoutes from './routes/userRoutes.js'
await connectDB()

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
// ROUTES
// User Routes
app.use('/api/v1/auth', userRoutes)

// health route
app.get('/', (req, res) => {
  res.send({ status: 'ok', app: 'Taskboard' })
})

app.listen(PORT, (req, res) => {
  console.log(`Server is running on port ${PORT}`)
})
