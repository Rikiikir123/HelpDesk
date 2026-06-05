const express = require('express')
const cors = require('cors')
const app = express()
const port = 30177
require('dotenv').config()

app.use(cors())
app.use(express.json())



app.get('/', (req, res) => {
  res.send('Backend server is up and running!')
})




app.listen(port, () => {
 console.log(`Example app listening at http://localhost:${port}`)
})