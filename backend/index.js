const express = require('express')
const cors = require('cors')
const path = require('path')
const app = express()
const port = 30177
const authRoutes = require('./routes/auth')
const ticketRoutes = require('./routes/tickets.routes')
const adminRoutes = require('./routes/admin.routes')
require('dotenv').config()


app.use(cors())
app.use(express.json()) 
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/api/auth', authRoutes)
app.use('/api/tickets', ticketRoutes)
app.use('/api/admin', adminRoutes)



app.get('/', (req, res) => {
  res.send('Backend server is up and running!')
})

// Central error handler
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

app.listen(port, () => {
 console.log(`Example app listening at http://localhost:${port}`)
})