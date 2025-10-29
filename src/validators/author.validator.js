const Joi = require('joi');

const createAuthorSchema = Joi.object({
  name: Joi.string().min(2).max(100).required().messages({
    'string.empty': 'Name is required',
    'string.min': 'Name must be at least 2 characters long',
    'string.max': 'Name cannot exceed 100 characters'
  }),
  email: Joi.string().email().required().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please provide a valid email'
  }),
  bio: Joi.string().max(500).optional(),
  birthDate: Joi.date().optional(),
  nationality: Joi.string().optional()
});

const updateAuthorSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional(),
  bio: Joi.string().max(500).optional(),
  birthDate: Joi.date().optional(),
  nationality: Joi.string().optional()
}).min(1);

module.exports = {
  createAuthorSchema,
  updateAuthorSchema
};
