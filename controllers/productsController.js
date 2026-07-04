const db = require("../db/queries")
const { body, validationResult, matchedData } = require("express-validator");

const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 15 characters.";
const numErr = "must only contain numbers"

const validateProduct = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Product name is required.")
    .isLength({ min: 2, max: 100 })
    .withMessage("Product name must be between 2 and 100 characters."),

  body("brand")
    .trim()
    .notEmpty()
    .withMessage("Brand is required.")
    .isLength({ min: 2, max: 100 })
    .withMessage("Brand must be between 2 and 100 characters."),

  body("price")
    .notEmpty()
    .withMessage("Price is required.")
    .isFloat({ min: 0.01 })
    .withMessage("Price must be a number greater than 0."),

  body("stock")
    .notEmpty()
    .withMessage("Stock is required.")
    .isInt({ min: 0, max: 999 })
    .withMessage("Stock must be a whole number between 0 and 999."),

  body("unit")
    .trim()
    .notEmpty()
    .withMessage("Unit is required.")
    .isLength({ max: 15 })
    .withMessage("Unit must be 15 characters or less."),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required.")
    .isLength({ max: 250 })
    .withMessage("Description must be 250 characters or less."),

  body("category_id")
    .notEmpty()
    .withMessage("Category is required.")
    .isInt({ min: 1 })
    .withMessage("Category must be valid."),
];

exports.productsListGet = async(req, res, next) => {
    const products = await db.getAllProducts()

    res.render("products", {products: products})
}

exports.productCreateGet = async(req, res) => {
    const categories = await db.getAllCategories();
    res.render("createProduct", { categories, formData: {} });
}

exports.productCreatePost = [
  validateProduct,
  async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const categories = await db.getAllCategories();
      return res.status(400).render("createProduct", {
        errors: errors.array(),
        categories,
        formData: req.body,
      });
    }

    try {
      const { name, brand, price, stock, unit, description, category_id } = matchedData(req);
      await db.createProduct({
        name,
        brand,
        price,
        stock,
        unit,
        description,
        category_id,
      });
      res.redirect("/products");
    } catch (error) {
      next(error);
    }
  },
];

exports.productUpdateGet = async (req, res, next) => {
    try {
        const [currentProduct, categories] = await Promise.all([
            db.getItemById(req.params.id),
            db.getAllCategories(),
        ]);

        if (!currentProduct) {
            return res.status(404).send("Product not found");
        }

        res.render("updateProduct", { currentProduct, categories });
    } catch (err) {
        next(err);
    }
};

exports.productUpdatePost = [
    validateProduct,
    async (req, res, next) => {
        const errors = validationResult(req);
        const [currentProduct, categories] = await Promise.all([
            db.getItemById(req.params.id),
            db.getAllCategories(),
        ]);

        if (!currentProduct) {
            return res.status(404).send("Product not found");
        }

        if (!errors.isEmpty()) {
            return res.status(400).render("updateProduct", {
                errors: errors.array(),
                currentProduct: {
                    ...currentProduct,
                    ...req.body,
                },
                categories,
            });
        }

        try {
            const { name, brand, price, stock, unit, description, category_id } = matchedData(req);

            await db.updateItem(req.params.id, {
                name,
                brand,
                price,
                stock,
                unit,
                description,
                category_id,
            });

            res.redirect("/products");
        } catch (err) {
            next(err);
        }
    },
];

exports.productDeletePost = async(req, res, next) => {
    try {
        await db.deleteItem(req.params.id)
        res.redirect("/products");
    } catch(err) {
        next(err)
    }
}
