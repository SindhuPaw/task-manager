const express = require('express');
const cors = require('cors');
const tasksRouter = require('./routes/tasks');

const app = express();
const port = 3001; // Port untuk backend

// Middleware
app.use(cors());
app.use(express.json());

// Hubungkan rute API
app.use('/tasks', tasksRouter);

// Jalankan server "node app.js"
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});