const errorHandler = (error, req, res, next) => {

    if (res.headersSent) {
        return next(error);
    }

    let statusCode = error.statusCode || 500;
    let message = error.message;

    if (error.name === "ValidationError") {
        statusCode = 400;
    }

    if (error.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    if (error.code === 11000) {
        statusCode = 409;
        message = "Duplicate record already exists";
    }

    if (error.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON request body";
    }

    if (statusCode >= 500) {
        console.error(error);

        message = "Internal server error";
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;