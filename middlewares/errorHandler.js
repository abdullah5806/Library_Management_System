const AppError = require('../utils/appError');
const { nodeEnv } = require('../config/env');

const notFoundHandler = (req, res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

const handlePrismaError = (err) => {
  if (err.code === 'P2002') {
    const field = err.meta?.target ? err.meta.target.join(', ') : 'field';
    return new AppError(`Duplicate value for ${field}. Please use another value.`, 409);
  }
  if (err.code === 'P2025') {
    return new AppError('Requested record was not found in the database.', 404);
  }
  if (err.code === 'P2003') {
    return new AppError('Invalid reference ID provided (foreign key constraint).', 400);
  }
  return null;
};

const errorHandler = (err, req, res, next) => {
  let customError = err;

  if (err.code && err.code.startsWith('P')) {
    customError = handlePrismaError(err) || err;
  }

  const statusCode = customError.statusCode || 500;
  const status = customError.status || 'error';

  const response = {
    success: false,
    status,
    message: customError.message || 'Internal Server Error',
  };

  if (nodeEnv === 'development') {
    response.stack = customError.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
