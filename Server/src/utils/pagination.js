const getPagination = (query) => {
  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 10);

  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    const error = new Error("Invalid pagination parameters");

    error.statusCode = 400;

    throw error;
  }

  const skip = (page - 1) * limit;

  if (!Number.isSafeInteger(skip)) {
    const error = new Error("Page number is too large");
    error.statusCode = 400;
    throw error;
  }

  return {
    page,
    limit,
    skip,
  };
};

module.exports = getPagination;
