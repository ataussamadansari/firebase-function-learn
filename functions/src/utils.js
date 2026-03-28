const withAuth = (handler) => {
  return async (req, res) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
          error: "Unauthorized",
        });
      }

      const token = authHeader.split("Bearer ")[1];

      const admin = require("firebase-admin");
      const decoded = await admin.auth().verifyIdToken(token);

      req.user = decoded;

      return handler(req, res);
    } catch (error) {
      return res.status(401).json({
        error: "Invalid token",
      });
    }
  };
};

module.exports = {withAuth};
