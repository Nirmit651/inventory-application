const express = require("express");
const app = express();
const path = require("node:path");
const indexRouter = require("./routes/indexRouter")
const productsRouter = require("./routes/productsRouter");
const categoriesRouter = require("./routes/categoriesRouter");

const PORT = process.env.PORT || 3002;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/products", productsRouter);
app.use("/categories", categoriesRouter);


app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});
