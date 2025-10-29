const Joi = require('joi');

const createBookSchema = Joi.object({
  title: Joi.string().min(1).max(200).required().messages({
    'string.empty': 'Title is required',
    'string.max': 'Title cannot exceed 200 characters'
  }),
  author: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required().messages({
    'string.empty': 'Author is required',
    'string.pattern.base': 'Invalid author ID format'
  }),
  isbn: Joi.string().pattern(/^[\d-]{10,17}$/).required().messages({
    'string.empty': 'ISBN is required',
    'string.pattern.base': 'Please enter a valid ISBN'
  }),
  publishedYear: Joi.number().integer().min(1000).max(new Date().getFullYear()).optional(),
  genre: Joi.string().valid('Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Fantasy', 'Mystery', 'Romance', 'Thriller', 'Other').optional(),
  pages: Joi.number().integer().min(1).optional(),
  language: Joi.string().optional(),
  description: Joi.string().max(1000).optional(),
  availableCopies: Joi.number().integer().min(0).optional()
});

const updateBookSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional(),
  author: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).optional(),
  isbn: Joi.string().pattern(/^[\d-]{10,17}$/).optional(),
  publishedYear: Joi.number().integer().min(1000).max(new Date().getFullYear()).optional(),
  genre: Joi.string().valid('Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Fantasy', 'Mystery', 'Romance', 'Thriller', 'Other').optional(),
  pages: Joi.number().integer().min(1).optional(),
  language: Joi.string().optional(),
  description: Joi.string().max(1000).optional(),
  availableCopies: Joi.number().integer().min(0).optional()
}).min(1);

const searchQuerySchema = Joi.object({
  authorName: Joi.string().optional(),
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).max(100).optional()
});

module.exports = {
  createBookSchema,
  updateBookSchema,
  searchQuerySchema
};
