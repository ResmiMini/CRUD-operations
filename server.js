
const express = require('express');
const app = express();
const connectDB = require('./config/db');
const postRoutes = require('./routes/postRoutes');

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/', postRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
