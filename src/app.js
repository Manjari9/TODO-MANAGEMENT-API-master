require('dotenv').config();

const express = require('express');
const todoRoutes = require('./routes/todoRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Todo Management API',
    routes: ['/todos', '/todos/completed', '/todos/:id']
  });
});

app.use('/todos', todoRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;
