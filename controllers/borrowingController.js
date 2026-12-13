const Borrowing = require('../models/borrowingModel');
const Book = require('../models/bookModel');
const Member = require('../models/memberModel');
const AppError = require('../utils/appError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/responseHandler');

// 11. GET /api/borrowings
const getAllBorrowings = asyncHandler(async (req, res) => {
  const records = await Borrowing.findAll(req.query);
  return sendSuccess(
    res,
    200,
    'Borrowing records retrieved successfully',
    records,
    { count: records.length }
  );
});

// 12. GET /api/borrowings/:id
const getBorrowingById = asyncHandler(async (req, res, next) => {
  const record = await Borrowing.findById(req.params.id);
  if (!record) {
    return next(
      new AppError(`Borrowing record with ID ${req.params.id} not found`, 404)
    );
  }
  return sendSuccess(res, 200, 'Borrowing record retrieved successfully', record);
});

// 13. POST /api/borrowings
const createBorrowing = asyncHandler(async (req, res, next) => {
  const { bookId, memberId, dueDate } = req.body;

  if (!bookId || !memberId) {
    return next(new AppError('Please provide both bookId and memberId', 400));
  }

  const book = await Book.findById(bookId);
  if (!book) {
    return next(new AppError(`Book with ID ${bookId} not found`, 404));
  }

  if (book.availableCopies < 1) {
    return next(
      new AppError(`No available copies left for "${book.title}"`, 400)
    );
  }

  const member = await Member.findById(memberId);
  if (!member) {
    return next(new AppError(`Member with ID ${memberId} not found`, 404));
  }

  if (member.status !== 'ACTIVE') {
    return next(
      new AppError(`Member "${member.name}" is not active`, 400)
    );
  }

  const newRecord = await Borrowing.createBorrowingTransaction({
    bookId,
    memberId,
    dueDate,
  });

  return sendSuccess(res, 201, 'Book borrowed successfully', newRecord);
});

// 14. PATCH /api/borrowings/:id/return
const returnBook = asyncHandler(async (req, res, next) => {
  const existingRecord = await Borrowing.findById(req.params.id);
  if (!existingRecord) {
    return next(
      new AppError(`Borrowing record with ID ${req.params.id} not found`, 404)
    );
  }

  if (existingRecord.status === 'RETURNED') {
    return next(new AppError('This book has already been returned', 400));
  }

  const updatedRecord = await Borrowing.markReturnedTransaction(existingRecord);
  return sendSuccess(res, 200, 'Book returned successfully', updatedRecord);
});

// 15. DELETE /api/borrowings/:id
const deleteBorrowing = asyncHandler(async (req, res, next) => {
  const existingRecord = await Borrowing.findById(req.params.id);
  if (!existingRecord) {
    return next(
      new AppError(`Borrowing record with ID ${req.params.id} not found`, 404)
    );
  }

  const deletedRecord = await Borrowing.deleteByIdTransaction(existingRecord);
  return sendSuccess(
    res,
    200,
    'Borrowing record deleted successfully',
    deletedRecord
  );
});

module.exports = {
  getAllBorrowings,
  getBorrowingById,
  createBorrowing,
  returnBook,
  deleteBorrowing,
};
