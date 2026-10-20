const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server error";

    // MongoDB duplicate key error
    if (err.code === 11000) {
        statusCode = 409;

        const field = Object.keys(err.keyValue || {})[0];

        message = field
            ? `${field} already used`
            : "A unique field already exists";
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;

        message = Object.values(err.errors).map((error) => ({
            field: error.path,
            message: error.message
        }));
    }

    // Mongoose CastError
    if (err.name === "CastError") {
        statusCode = 400;
        message = `Invalid value for ${err.path}`;
    }

    // MongoDB connection errors
    if (
        err.name === "MongooseServerSelectionError" ||
        err.name === "MongoNetworkError"
    ) {
        statusCode = 503;
        message = "Database service is temporarily unavailable";
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === "development" && {
            stack: err.stack
        })
    });
};

export default errorHandler;