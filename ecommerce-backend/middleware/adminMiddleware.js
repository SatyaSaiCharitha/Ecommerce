export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    // User is an admin, allow them to proceed to the next function/controller
    next();
  } else {
    // User is not an admin, block the request
    res.status(403).json({ message: 'Access denied. Admin authorization required.' });
  }
};