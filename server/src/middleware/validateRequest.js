// Simple placeholder for request validation middleware.
// Can be extended later with a validation library.

function validateRequest(_schema) {
  return (req, _res, next) => {
    // Currently no-op, just continue.
    next();
  };
}

module.exports = validateRequest;
