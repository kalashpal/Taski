const Book = require('../models/Book');
const Author = require('../models/Author');

// @desc    Create a new book
// @route   POST /api/books
// @access  Public
exports.createBook = async (req, res, next) => {
  try {
    // Verify author exists
    const authorExists = await Author.findById(req.body.author);
    if (!authorExists) {
      return res.status(404).json({
        success: false,
        message: 'Author not found'
      });
    }
    
    const book = await Book.create(req.body);
    await book.populate('author', 'name email');
    
    res.status(201).json({
      success: true,
      data: book
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'ISBN already exists'
      });
    }
    next(error);
  }
};

// @desc    Get all books with pagination
// @route   GET /api/books
// @access  Public
exports.getAllBooks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    
    const total = await Book.countDocuments();
    
    const books = await Book.find()
      .populate('author', 'name email nationality')
      .select('-__v')
      .sort({ createdAt: -1 })
      .skip(startIndex)
      .limit(limit);
    
    const pagination = {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalBooks: total,
      limit: limit,
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1
    };
    
    res.status(200).json({
      success: true,
      count: books.length,
      pagination,
      data: books
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('author', 'name email bio nationality');
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search books by author name
// @route   GET /api/books/search/author
// @access  Public
exports.searchBooksByAuthor = async (req, res, next) => {
  try {
    const { authorName } = req.query;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    
    if (!authorName) {
      return res.status(400).json({
        success: false,
        message: 'Author name is required for search'
      });
    }
    
    // Find authors matching the name
    const authors = await Author.find({
      name: { $regex: authorName, $options: 'i' }
    }).select('_id');
    
    if (authors.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        data: [],
        message: 'No authors found matching the search criteria'
      });
    }
    
    const authorIds = authors.map(author => author._id);
    
    const total = await Book.countDocuments({ author: { $in: authorIds } });
    
    const books = await Book.find({ author: { $in: authorIds } })
      .populate('author', 'name email nationality')
      .select('-__v')
      .sort({ createdAt: -1 })
      .skip(startIndex)
      .limit(limit);
    
    const pagination = {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalBooks: total,
      limit: limit,
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1
    };
    
    res.status(200).json({
      success: true,
      count: books.length,
      pagination,
      data: books
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Public
exports.updateBook = async (req, res, next) => {
  try {
    // If author is being updated, verify it exists
    if (req.body.author) {
      const authorExists = await Author.findById(req.body.author);
      if (!authorExists) {
        return res.status(404).json({
          success: false,
          message: 'Author not found'
        });
      }
    }
    
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('author', 'name email');
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'ISBN already exists'
      });
    }
    next(error);
  }
};

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Public
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    await book.deleteOne();
    
    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
