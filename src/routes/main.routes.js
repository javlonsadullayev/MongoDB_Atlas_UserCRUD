const Router = require("express");
const userRouter = require("./user.routes");

const mainRouter = Router();

mainRouter.use("/users",userRouter)

module.exports = mainRouter;
