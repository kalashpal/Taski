const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required'],
      trim: true,
      minlength: [1, 'Title must be at least 1 character long'],
      maxlength: [200, 'Title cannot exceed 200 characters']
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: [true, 'Author is required']
    },
    isbn: {
      type: String,
      required: [true, 'ISBN is required'],
      unique: true,
      trim: true,
      match: [/^[\d-]{10,17}$/, 'Please enter a valid ISBN']
    },
    publishedYear: {
      type: Number,
      min: [1000, 'Published year must be valid'],
      max: [new Date().getFullYear(), 'Published year cannot be in the future']
    },
    genre: {
      type: String,
      trim: true,
      enum: {
        values: ['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Fantasy', 'Mystery', 'Romance', 'Thriller', 'Other'],
        message: 'Genre must be a valid category'
      }
    },
    pages: {
      type: Number,
      min: [1, 'Pages must be at least 1']
    },
    language: {
      type: String,
      default: 'English',
      trim: true
    },
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    availableCopies: {
      type: Number,
      default: 1,
      min: [0, 'Available copies cannot be negative']
    }
  },
  {
    timestamps: true
  }
);

// Index for text search and author lookup
bookSchema.index({ title: 'text', description: 'text' });
bookSchema.index({ author: 1 });

module.exports = mongoose.model('Book', bookSchema);
