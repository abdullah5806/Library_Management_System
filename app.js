const express = require('express');
const { apiPrefix } = require('./config/env');
const requestLogger = require('./middlewares/requestLogger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const bookRoutes = require('./routes/bookRoutes');
const memberRoutes = require('./routes/memberRoutes');
const borrowingRoutes = require('./routes/borrowingRoutes');

const app = express();

// Built-in body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom request logging middleware
app.use(requestLogger);

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Library Management System API (MySQL + Prisma ORM) is running',
    endpoints: {
      books: `${apiPrefix}/books`,
      members: `${apiPrefix}/members`,
      borrowings: `${apiPrefix}/borrowings`,
    },
  });
});

// Mount resource routes (15 routes total)
app.use(`${apiPrefix}/books`, bookRoutes);
app.use(`${apiPrefix}/members`, memberRoutes);
app.use(`${apiPrefix}/borrowings`, borrowingRoutes);

// 404 & centralized error handling middlewares
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
