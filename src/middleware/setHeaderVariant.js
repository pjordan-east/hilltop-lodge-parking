export default function setHeaderVariant(req, res, next) {
  res.locals.showMinHeader = req.path.startsWith("/booking");
  res.locals.showLoggedInHeader = req.path.startsWith("/dashboard");
  next();
}
