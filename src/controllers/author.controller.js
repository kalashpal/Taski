const Author = require('../models/Author');
const Book = require('../models/Book');

// @desc    Create a new author
// @route   POST /api/authors
// @access  Public
exports.createAuthor = async (req, res, next) => {
  try {
    const author = await Author.create(req.body);
    
    res.status(201).json({
      success: true,
      data: author
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
    next(error);
  }
};

// @desc    Get all authors
// @route   GET /api/authors
// @access  Public
exports.getAllAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().select('-__v').sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: authors.length,
      data: authors
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single author by ID
// @route   GET /api/authors/:id
// @access  Public
exports.getAuthorById = async (req, res, next) => {
  try {
    const author = await Author.findById(req.params.id)
      .populate({
        path: 'books',
        select: 'title isbn publishedYear genre'
      });
    
    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Author not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: author
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update author
// @route   PUT /api/authors/:id
// @access  Public
exports.updateAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Author not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: author
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
    next(error);
  }
};

// @desc    Delete author
// @route   DELETE /api/authors/:id
// @access  Public
exports.deleteAuthor = async (req, res, next) => {
  try {
    const author = await Author.findById(req.params.id);
    
    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Author not found'
      });
    }
    
    // Check if author has books
    const bookCount = await Book.countDocuments({ author: req.params.id });
    if (bookCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete author with ${bookCount} book(s). Please delete or reassign the books first.`
      });
    }
    
    await author.deleteOne();
    
    res.status(200).json({
      success: true,
      message: 'Author deleted successfully',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
