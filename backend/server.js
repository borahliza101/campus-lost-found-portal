const multer = require('multer')
const path = require('path')
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
require('dotenv').config()
const Item = require('./models/Item')
const User = require('./models/User')

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(null, 'uploads/')
  },

  filename: function (req, file, cb) {

    const uniqueName = Date.now() + path.extname(file.originalname)

    cb(null, uniqueName)
  }
})

const upload = multer({ storage: storage })

const app = express()

app.use(cors())
app.use(express.json())

app.use('/uploads', express.static('uploads'))

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err))

app.get('/', (req, res) => {
  res.send('Backend running')
})

app.get('/users', async (req, res) => {

  try {

    const users = await User.find()

    res.json(users)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })

  }
})

app.post('/items', upload.single('image'), async (req, res) => {

  try {

    const itemData = {

      ...req.body,

      image: req.file
        ? `http://localhost:5000/uploads/${req.file.filename}`
        : ''

    }

    const item = await Item.create(itemData)

    res.json(item)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
})

app.get('/items', async (req, res) => {

  try {

    const regNo = req.query.userReg

    // If userReg exists → return only that user's items
    if (regNo) {

      const items = await Item.find({
        userReg: regNo
      })

      return res.json(items)
    }

    // Otherwise return all items
    const items = await Item.find()

    res.json(items)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
})

app.delete('/items/:id', async (req, res) => {

  try {

    await Item.findByIdAndDelete(req.params.id)

    res.json({ message: 'Item deleted' })

  } catch (error) {

    res.status(500).json({ error: error.message })

  }
})

app.put('/items/:id/resolve', async (req, res) => {

  try {

    const updatedItem =
      await Item.findByIdAndUpdate(

        req.params.id,

        {
          status: 'Resolved'
        },

        {
          new: true
        }
      )

    res.json(updatedItem)

  } catch (error) {

    res.status(500).json({
      error: error.message
    })
  }
})

app.post('/signup', async (req, res) => {

    try {

        const { regNo, password } = req.body

        // Check if user already exists
        const existingUser = await User.findOne({ regNo })

        if (existingUser) {

            return res.status(400).json({
                message: 'User already exists'
            })
        }

        // Create new user
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
          regNo,
          password: hashedPassword
        })

        await newUser.save()

        res.json({
            message: 'Signup successful'
        })

    } catch (error) {

        res.status(500).json({
            error: error.message
        })
    }
})

app.post('/login', async (req, res) => {

    try {

        const { regNo, password } = req.body

        const user = await User.findOne({ regNo })

        // User not found
        if (!user) {

            return res.status(400).json({
                message: 'User not found'
            })
        }

        // Wrong password
        const isMatch = await bcrypt.compare(
          password,
          user.password
        )

        if (!isMatch) {
          return res.status(400).json({
            message: 'Wrong password'
          })
        }

        // Success
        res.json({
            message: 'Login successful'
        })

    } catch (error) {

        res.status(500).json({
            error: error.message
        })
    }
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})