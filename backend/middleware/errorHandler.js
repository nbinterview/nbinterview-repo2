import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    console.log('-----message', message, statusCode, errors);
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export const errorHandler = (err, req, res, next) => {
  if (err instanceof ZodError) {
    const fieldErrors = {};
    err.issues.forEach((issue) => {
      const field = issue.path.join('.') || 'root';
      if (!fieldErrors[field]) {
        fieldErrors[field] = [];
      }
      fieldErrors[field].push(issue.message);
    });

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: fieldErrors,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path}: ${err.value}`,
      errors: null,
    });
  }

  if (err.name === 'ValidationError') {
    const fieldErrors = {};
    Object.keys(err.errors).forEach((key) => {
      fieldErrors[key] = [err.errors[key].message];
    });

    return res.status(400).json({
      success: false,
      message: 'Database validation failed',
      errors: fieldErrors,
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    errors: err.errors || null,
  });
};
