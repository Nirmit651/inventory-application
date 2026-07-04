const db = require("../db/queries")


exports.categoriesView = async(req, res) => {
    const categories = await db.getAllCategories()

    res.render("categories", {categories: categories})
}