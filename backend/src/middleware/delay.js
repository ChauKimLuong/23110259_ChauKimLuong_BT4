const delay = (duration = 0) => {
  return (req, res, next) => {
    setTimeout(next, duration);
  };
};

module.exports = delay;
