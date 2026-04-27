const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");

router.post("/add", (req, res) => cartController.addProduct(req, res));
router.delete("/remove/:index", (req, res) => cartController.removeProduct(req, res));
router.get("/", (req, res) => cartController.getCart(req, res));

module.exports = router;