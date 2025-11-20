const Router = require("express");
const userController = require("../controllers/user.controller");

const userRouter = Router();

userRouter.get("/",userController.GET_ALL_USERS);
userRouter.post("/create",userController.CREATE_USER)
userRouter.route("/:id").get(userController.GET_ONE_USER).put(userController.
UPDATE_USER).delete(userController.DELETE_USER)
userRouter.post("/register",userController.REGISTER)
userRouter.post("/login",userController.LOGIN)

module.exports = userRouter;