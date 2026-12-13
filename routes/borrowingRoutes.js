const express = require('express');
const {
  getAllBorrowings,
  getBorrowingById,
  createBorrowing,
  returnBook,
  deleteBorrowing,
} = require('../controllers/borrowingController');

const router = express.Router();

router.route('/').get(getAllBorrowings).post(createBorrowing);
router.route('/:id').get(getBorrowingById).delete(deleteBorrowing);
router.patch('/:id/return', returnBook);

module.exports = router;
