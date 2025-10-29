const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');
const authorRoutes = require('./routes/author.routes');
const bookRoutes = require('./routes/book.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Library Management API',
    version: '1.0.0',
    endpoints: {
      authors: '/api/authors',
      books: '/api/books',
      searchBooks: '/api/books/search/author?authorName=<name>'
    }
  });
});

app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);

// Error handler (must be last)
app.use(errorHandler);

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

module.exports = app;
