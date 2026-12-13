const { prisma } = require('../config/db');

const includeRelations = {
  book: {
    select: { id: true, title: true, isbn: true },
  },
  member: {
    select: { id: true, name: true, email: true },
  },
};

const findAll = async ({ status, memberId, bookId } = {}) => {
  const where = {};

  if (status) {
    where.status = status.toUpperCase();
  }
  if (memberId) {
    where.memberId = Number(memberId);
  }
  if (bookId) {
    where.bookId = Number(bookId);
  }

  return prisma.borrowingRecord.findMany({
    where,
    include: includeRelations,
    orderBy: { id: 'asc' },
  });
};

const findById = async (id) => {
  return prisma.borrowingRecord.findUnique({
    where: { id: Number(id) },
    include: includeRelations,
  });
};

const createBorrowingTransaction = async ({ bookId, memberId, dueDate }) => {
  const defaultDueDate = new Date();
  defaultDueDate.setDate(defaultDueDate.getDate() + 14);

  return prisma.$transaction(async (tx) => {
    await tx.book.update({
      where: { id: Number(bookId) },
      data: { availableCopies: { decrement: 1 } },
    });

    return tx.borrowingRecord.create({
      data: {
        bookId: Number(bookId),
        memberId: Number(memberId),
        dueDate: dueDate ? new Date(dueDate) : defaultDueDate,
        status: 'BORROWED',
      },
      include: includeRelations,
    });
  });
};

const markReturnedTransaction = async (record) => {
  return prisma.$transaction(async (tx) => {
    const book = await tx.book.findUnique({ where: { id: record.bookId } });

    if (book && book.availableCopies < book.totalCopies) {
      await tx.book.update({
        where: { id: record.bookId },
        data: { availableCopies: { increment: 1 } },
      });
    }

    return tx.borrowingRecord.update({
      where: { id: record.id },
      data: {
        status: 'RETURNED',
        returnDate: new Date(),
      },
      include: includeRelations,
    });
  });
};

const deleteByIdTransaction = async (record) => {
  return prisma.$transaction(async (tx) => {
    if (record.status === 'BORROWED') {
      const book = await tx.book.findUnique({ where: { id: record.bookId } });
      if (book && book.availableCopies < book.totalCopies) {
        await tx.book.update({
          where: { id: record.bookId },
          data: { availableCopies: { increment: 1 } },
        });
      }
    }

    return tx.borrowingRecord.delete({
      where: { id: record.id },
    });
  });
};

module.exports = {
  findAll,
  findById,
  createBorrowingTransaction,
  markReturnedTransaction,
  deleteByIdTransaction,
};
