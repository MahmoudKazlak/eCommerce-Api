export const asyncHandler = (fn) => {
  //try-catch
  return (req, res, next) => {
    fn(req, res, next).catch((error) => {
      return res.status(500).json({
        message: "catch error",
        err: error.message,
        stack: error.stack,
      });
      // return next(new Error(error, { cause: 500}));
    });
  };
};
