const errorHandler = (err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let status = err.status || 'error';

  // Mongoose invalid ObjectId
  if (err.name === 'CastError') {
    message = `Resource not found. Invalid: ${err.path}`;
    statusCode = 404;
    status = 'fail';
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    message = Object.values(err.errors).map(el => el.message).join(', ');
    statusCode = 400;
    status = 'fail';
  }

  // MongoDB duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue);
    message = `Duplicate field value: ${field}`;
    statusCode = 400;
    status = 'fail';
  }

  if (!err.isOperational) {
    if (process.env.NODE_ENV === 'production') {
      message = 'Something went very wrong!';
    }
    statusCode = 500;
    status = 'error';
  }

  res.status(statusCode).json({
    success: false,
    status,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

export default errorHandler;
