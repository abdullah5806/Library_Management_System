const { prisma } = require('../config/db');

const findAll = async ({ genre, author, available } = {}) => {
  const where = {};

  if (genre) {
    where.genre = { equals: genre };
  }

  if (author) {
    where.author = { contains: author };
  }

  if (available !== undefined) {
    where.availableCopies = available === 'true' ? { gt: 0 } : { equals: 0 };
  }

  return prisma.book.findMany({
    where,
    orderBy: { id: 'asc' },
  });
};

const findById = async (id) => {
  return prisma.book.findUnique({
    where: { id: Number(id) },
  });
};

const findByIsbn = async (isbn) => {
  return prisma.book.findUnique({
    where: { isbn: isbn.trim() },
  });
};

const create = async (bookData) => {
  const totalCopies = Number(bookData.totalCopies ?? 1);

  return prisma.book.create({
    data: {
      title: bookData.title.trim(),
      author: bookData.author.trim(),
      isbn: bookData.isbn.trim(),
      genre: bookData.genre ? bookData.genre.trim() : 'General',
      publishedYear: bookData.publishedYear ? Number(bookData.publishedYear) : null,
      totalCopies,
      availableCopies:
        bookData.availableCopies !== undefined
          ? Number(bookData.availableCopies)
          : totalCopies,
    },
  });
};

const updateById = async (id, updates) => {
  const existing = await findById(id);
  if (!existing) return null;

  const data = {};
  if (updates.title !== undefined) data.title = updates.title.trim();
  if (updates.author !== undefined) data.author = updates.author.trim();
  if (updates.isbn !== undefined) data.isbn = updates.isbn.trim();
  if (updates.genre !== undefined) data.genre = updates.genre.trim();
  if (updates.publishedYear !== undefined) data.publishedYear = Number(updates.publishedYear);
  if (updates.totalCopies !== undefined) data.totalCopies = Number(updates.totalCopies);
  if (updates.availableCopies !== undefined) data.availableCopies = Number(updates.availableCopies);

  return prisma.book.update({
    where: { id: Number(id) },
    data,
  });
};

const deleteById = async (id) => {
  const existing = await findById(id);
  if (!existing) return null;

  return prisma.book.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  findAll,
  findById,
  findByIsbn,
  create,
  updateById,
  deleteById,
};
