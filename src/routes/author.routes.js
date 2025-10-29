const express = require('express');
const router = express.Router();
const {
  createAuthor,
  getAllAuthors,
  getAuthorById,
  updateAuthor,
  deleteAuthor
} = require('../controllers/author.controller');
const { validate } = require('../middlewares/validate');
const { createAuthorSchema, updateAuthorSchema } = require('../validators/author.validator');

router.post('/', validate(createAuthorSchema), createAuthor);
router.get('/', getAllAuthors);
router.get('/:id', getAuthorById);
router.put('/:id', validate(updateAuthorSchema), updateAuthor);
router.delete('/:id', deleteAuthor);

module.exports = router;
