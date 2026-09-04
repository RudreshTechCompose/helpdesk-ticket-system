export const requiredRoles = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(400)
        .json({ message: "Authentication required", status: 400 });
    }
    if (!allowedRoles.includes(req.user)) {
      return res
        .status(403)
        .json({ message: "Permission denied", status: 403 });
    }
    next();
  };
};
export const requiredAdmin = requiredRoles(["ADMIN"]);
export const requiredAgent = requiredRoles(["AGENT"]);
