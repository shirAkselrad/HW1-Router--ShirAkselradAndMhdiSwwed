//Shir Akselrad and Mhdi Swwed
const express = require("express");
const router = express.Router();
const path = require("path");

const { products } = require("../data");
let product = null;

//this middleware check if the wanted product is exist
const checkProduct = (req, res, next) => {
  const { id } = req.params;
  if (id >= 1) {
    console.log(id);
    product = products.find((product) => product.id === Number(id));
    if (product != null) {
      next();
      return;
    }
  }
  res.status(404).send("Product not found"); //in case we haven't find the product
};

//this middleware check if the product exists and check the params in body
const alreadyExists = (req, res, next) => {
  const id = req.body.id;
  const name = req.body.name;
  const price = req.body.price;
  const stock = req.body.stock;
  if (
    id != null &&
    id != "" &&
    name != null &&
    name != "" &&
    price != null &&
    price != "" &&
    Number(price) > 1 &&
    stock != "" &&
    stock != null &&
    Number(stock) > 0
  ) {
    console.log(id);
    product = products.find((product) => product.id === Number(id));
    if (product == null) {
      next();
      return;
    }
  }
  res.status(404).send("Couldn't add product-Invalid inputs");
};

//this middleware check if the product exists for update
const updateCheck = (req, res, next) => {
  const { id } = req.params;
  const name = req.body.name;
  const price = req.body.price;
  const stock = req.body.stock;

  if (
    name != null &&
    name != "" &&
    price != null &&
    price != "" &&
    Number(price) > 1 &&
    stock != "" &&
    stock != null &&
    Number(stock) > 0
  ) {
    product = products.find((product) => product.id === Number(id));
    if (product) {
      next();
      return;
    } else res.status(404).send("Product wasn't pround");
  } else res.status(404).send("Invalid inputes");
};

//POST/api/products
router.post("/", alreadyExists, (req, res) => {
  const productData = req.body;
  products.push(productData);
  res.status(200).send("Product added successfully!");
});

//GET /api/products
router.get("/", (req, res) => {
  res.status(200).json(products);
});

//PUT /api/products/:id
router.put("/:id", updateCheck, (req, res) => {
  const productData = req.body;
  product.name = productData.name;
  product.price = productData.price;
  product.stock = productData.stock;
  res.status(200).send("The product have been updated successfully!");
});

//GET /api/products/:id
router.get("/:id", checkProduct, (req, res) => {
  res.status(200).send(product);
});

//DELETE /api/products/:id
router.delete("/:id", checkProduct, (req, res) => {
  const { id } = req.params;
  products.splice(Number(id) - 1, 1);
  res.status(200).send("The product was removed successfully!");
});
module.exports = router;
