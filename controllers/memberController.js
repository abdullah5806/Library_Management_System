const Member = require('../models/memberModel');
const AppError = require('../utils/appError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/responseHandler');

// 6. GET /api/members
const getAllMembers = asyncHandler(async (req, res) => {
  const members = await Member.findAll(req.query);
  return sendSuccess(res, 200, 'Members retrieved successfully', members, {
    count: members.length,
  });
});

// 7. GET /api/members/:id
const getMemberById = asyncHandler(async (req, res, next) => {
  const member = await Member.findById(req.params.id);
  if (!member) {
    return next(
      new AppError(`Member with ID ${req.params.id} not found`, 404)
    );
  }
  return sendSuccess(res, 200, 'Member retrieved successfully', member);
});

// 8. POST /api/members
const createMember = asyncHandler(async (req, res, next) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return next(new AppError('Please provide both name and email', 400));
  }

  const existing = await Member.findByEmail(email);
  if (existing) {
    return next(
      new AppError(`A member with email ${email} already exists`, 409)
    );
  }

  const newMember = await Member.create(req.body);
  return sendSuccess(res, 201, 'Member registered successfully', newMember);
});

// 9. PUT /api/members/:id
const updateMember = asyncHandler(async (req, res, next) => {
  const updatedMember = await Member.updateById(req.params.id, req.body);
  if (!updatedMember) {
    return next(
      new AppError(`Member with ID ${req.params.id} not found`, 404)
    );
  }
  return sendSuccess(res, 200, 'Member updated successfully', updatedMember);
});

// 10. DELETE /api/members/:id
const deleteMember = asyncHandler(async (req, res, next) => {
  const deletedMember = await Member.deleteById(req.params.id);
  if (!deletedMember) {
    return next(
      new AppError(`Member with ID ${req.params.id} not found`, 404)
    );
  }
  return sendSuccess(res, 200, 'Member deleted successfully', deletedMember);
});

module.exports = {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
};
