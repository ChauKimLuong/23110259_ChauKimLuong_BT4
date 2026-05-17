const getHomePage = (req, res) => {
  return res.render("index", {
    title: "BT3 Backend",
    message: "ExpressJS + MongoDB API is running"
  });
};

module.exports = {
  getHomePage
};
