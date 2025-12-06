import cors from 'cors'
import 'dotenv/config'
import express from 'express'
import connectDB from './configs/mongodb.js'

import courseRouter from './routes/courseRoute.js'
import educatorRouter from './routes/educatorRoutes.js'
import userRouter from './routes/userRoutes.js'

// App Config
const app = express()
const port = process.env.PORT || 5000

// Middlewares
app.use(express.json())
app.use(cors())

// DB Connection
connectDB()

// API Routes
app.get('/', (req, res) => res.send("API Working"))
app.use('/api/users', userRouter)
app.use('/api/course', courseRouter)
app.use('/api/educator', educatorRouter)

app.listen(port, () => console.log(`Server started on PORT ${port}`))
