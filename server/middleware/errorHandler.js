export function errorHandler(err, req, res, _next) {
  console.error('Error:', err);

  const isDevelopment = process.env.NODE_ENV === 'development';

  if (err.code === 'P2002') {
    return res.status(409).json({
      success: false,
      message: 'A record with this value already exists.',
      code: 'DUPLICATE_RECORD',
      ...(isDevelopment && { details: err.meta }),
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Record not found.',
      code: 'NOT_FOUND',
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  const code = err.code || 'INTERNAL_ERROR';

  return res.status(statusCode).json({
    success: false,
    message,
    code,
    ...(isDevelopment && { stack: err.stack }),
  });
}

export function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: 'Route not found',
    code: 'ROUTE_NOT_FOUND',
  });
}
