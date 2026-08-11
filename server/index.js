const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const promptRoutes = require('./routes/promptRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/prompts', promptRoutes);

app.get('/', (req, res) => {
  res.send('Promptify API is running...');
});

// MongoDB Atlas Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = MONGODB_URI="mongodb+srv://aryaaslmy84_db_user:FbDC3BA9wkpm7HVQ@cluster0.uqtcfsr.mongodb.net"

console.log('⏳ Connecting to MongoDB Atlas...');

  mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });