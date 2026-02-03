const rateLimit = require("express-rate-limit");

const createNoteLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: {
    message: "Too many notes created. Please try again later."
  }
});

module.exports = createNoteLimiter;
