const sendSuccess = (res, statusCode, message, data = null, meta = null) => {
  const payload = {
    success: true,
    message,
  };

  if (meta !== null) {
    payload.meta = meta;
  }

  if (data !== null) {
    payload.data = data;
  }

  return res.status(statusCode).json(payload);
};

module.exports = {
  sendSuccess,
};
