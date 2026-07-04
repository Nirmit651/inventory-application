const { Router } = require("express");
const productsController = require("../controllers/productsController");

const productsRouter = Router();

productsRouter.get("/", productsController.productsListGet);

productsRouter.get("/createProduct", productsController.productCreateGet);
productsRouter.post("/createProduct", productsController.productCreatePost);

productsRouter.get("/:id/update", productsController.productUpdateGet);
productsRouter.post("/:id/update", productsController.productUpdatePost);

productsRouter.post("/:id/delete", productsController.productDeletePost);

module.exports = productsRouter;