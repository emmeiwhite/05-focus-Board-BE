// models/Task.js
import mongoose from 'mongoose'

const TaskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Each Task belongs to a User [User(1)-->(*)Task]
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
)

export const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema)
