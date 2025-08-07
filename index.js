const express = require('express')
const app = express()
require('dotenv').config()
const cors = require('cors')
const port = process.env.PORT || 3000


//middleware
app.use(express.json())
app.use(cors())


//routes
const bookRoutes = require("./src/routes/bookRoutes.js")
app.use("/books", bookRoutes)

app.get('/', (req, res) => {
  res.send('Welcome to the Book Library API')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
