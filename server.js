// server.js

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const config = require('./src/config');
const recipeRoutes = require('./src/routes/recipeRoutes');
const ratingRoutes = require('./src/routes/ratingRoutes');
const errorHandler = require('./src/middleware/errorHandler');
const connectDB = require('./src/config/db');

// Connect to Database
// NOTE: Make sure to set up 'db.js' and 'index.js' in src/config/
connectDB();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/recipes', recipeRoutes);
app.use('/api/ratings', ratingRoutes);

// Simple health check route
app.get('/', (req, res) => {
  res.send('CookGen AI Recipe API is running!');
});

// Global Error Handler Middleware
// NOTE: Implement errorHandler.js in src/middleware/
app.use(errorHandler);

const PORT = config.PORT || 5000;
app.listen(PORT, () => {
  console.log(`CookGen Server started on port ${PORT}`);
});
