const { prisma } = require('../config/db');

const findAll = async ({ membershipType, status } = {}) => {
  const where = {};

  if (membershipType) {
    where.membershipType = membershipType.toUpperCase();
  }

  if (status) {
    where.status = status.toUpperCase();
  }

  return prisma.member.findMany({
    where,
    orderBy: { id: 'asc' },
  });
};

const findById = async (id) => {
  return prisma.member.findUnique({
    where: { id: Number(id) },
  });
};

const findByEmail = async (email) => {
  return prisma.member.findUnique({
    where: { email: email.trim().toLowerCase() },
  });
};

const create = async (memberData) => {
  return prisma.member.create({
    data: {
      name: memberData.name.trim(),
      email: memberData.email.trim().toLowerCase(),
      phone: memberData.phone ? memberData.phone.trim() : null,
      membershipType: memberData.membershipType
        ? memberData.membershipType.toUpperCase()
        : 'STANDARD',
      status: memberData.status ? memberData.status.toUpperCase() : 'ACTIVE',
    },
  });
};

const updateById = async (id, updates) => {
  const existing = await findById(id);
  if (!existing) return null;

  const data = {};
  if (updates.name !== undefined) data.name = updates.name.trim();
  if (updates.email !== undefined) data.email = updates.email.trim().toLowerCase();
  if (updates.phone !== undefined) data.phone = updates.phone.trim();
  if (updates.membershipType !== undefined) {
    data.membershipType = updates.membershipType.toUpperCase();
  }
  if (updates.status !== undefined) {
    data.status = updates.status.toUpperCase();
  }

  return prisma.member.update({
    where: { id: Number(id) },
    data,
  });
};

const deleteById = async (id) => {
  const existing = await findById(id);
  if (!existing) return null;

  return prisma.member.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  findAll,
  findById,
  findByEmail,
  create,
  updateById,
  deleteById,
};
