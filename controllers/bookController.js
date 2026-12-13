const Book = require('../models/bookModel');
const AppError = require('../utils/appError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/responseHandler');

// 1. GET /api/books
const getAllBooks = asyncHandler(async (req, res) => {
  const books = await Book.findAll(req.query);
  return sendSuccess(res, 200, 'Books retrieved successfully', books, {
    count: books.length,
  });
});

// 2. GET /api/books/:id
const getBookById = asyncHandler(async (req, res, next) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    return next(new AppError(`Book with ID ${req.params.id} not found`, 404));
  }
  return sendSuccess(res, 200, 'Book retrieved successfully', book);
});

// 3. POST /api/books
const createBook = asyncHandler(async (req, res, next) => {
  const { title, author, isbn } = req.body;

  if (!title || !author || !isbn) {
    return next(
      new AppError('Please provide title, author, and isbn for the book', 400)
    );
  }

  const existing = await Book.findByIsbn(isbn);
  if (existing) {
    return next(new AppError(`A book with ISBN ${isbn} already exists`, 409));
  }

  const newBook = await Book.create(req.body);
  return sendSuccess(res, 201, 'Book created successfully', newBook);
});

// 4. PUT /api/books/:id
const updateBook = asyncHandler(async (req, res, next) => {
  const updatedBook = await Book.updateById(req.params.id, req.body);
  if (!updatedBook) {
    return next(new AppError(`Book with ID ${req.params.id} not found`, 404));
  }
  return sendSuccess(res, 200, 'Book updated successfully', updatedBook);
});

// 5. DELETE /api/books/:id
const deleteBook = asyncHandler(async (req, res, next) => {
  const deletedBook = await Book.deleteById(req.params.id);
  if (!deletedBook) {
    return next(new AppError(`Book with ID ${req.params.id} not found`, 404));
  }
  return sendSuccess(res, 200, 'Book deleted successfully', deletedBook);
});

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
