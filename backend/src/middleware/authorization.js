import Jwt from "jsonwebtoken";
import "dotenv/config";
const AuthenticationMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized: Token not provided" });
  }
  try {
    const userData = Jwt.verify(token, process.env.JWT_SIGNATURE);
    req.user = userData;
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Invalid token - please login again" });
  }
  next();
};
export default AuthenticationMiddleware;
