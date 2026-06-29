const express = require('express')
const cors = require('cors')
const path = require('path')
const app = express()
const port = 30177
const authRoutes = require('./routes/auth')
const ticketRoutes = require('./routes/tickets.routes')
const adminRoutes = require('./routes/admin.routes')
require('dotenv').config()


const reactBuildPath = path.join(__dirname, '../frontend/dist');

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/api/auth', authRoutes)
app.use('/api/tickets', ticketRoutes)
app.use('/api/admin', adminRoutes)

app.use(express.static(reactBuildPath))

app.get('/*splat', (req, res) => {
  res.sendFile(path.join(reactBuildPath, 'index.html'));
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