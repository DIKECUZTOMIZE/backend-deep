export const asyncHandle = (handler) => {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch((err) => {
      next(err);
    });
  };
};
