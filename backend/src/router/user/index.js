import { Router } from "express";
import UserController from "../../controller/user/index.js";
import AuthenticationMiddleware from "../../middleware/authorization.js";

const UserRouter = Router();
UserRouter.get("/user-get", AuthenticationMiddleware, UserController.get);
UserRouter.put("/user-update", AuthenticationMiddleware, UserController.update);
UserRouter.delete("/user-delete", AuthenticationMiddleware, UserController.delete);
UserRouter.get("/user/:user", UserController.getOne);

export default UserRouter;
