const isAuthenticated = async function (req, res, next) {
  if (req.isAuthenticated()) {
    console.log('req.session,', req.session);
    return next();
  }
  res.status(401).json({ message: 'Unauthorized: Please log in first.' });
};

export default isAuthenticated;