const express = require('express');
const router = express.Router();
const {
  createBook,
  getAllBooks,
  getBookById,
  searchBooksByAuthor,
  updateBook,
  deleteBook
} = require('../controllers/book.controller');
const { validate, validateQuery } = require('../middlewares/validate');
const { createBookSchema, updateBookSchema, searchQuerySchema } = require('../validators/book.validator');

router.post('/', validate(createBookSchema), createBook);
router.get('/', getAllBooks);
router.get('/search/author', validateQuery(searchQuerySchema), searchBooksByAuthor);
router.get('/:id', getBookById);
router.put('/:id', validate(updateBookSchema), updateBook);
router.delete('/:id', deleteBook);

module.exports = router;
