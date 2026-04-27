// controllers/cartController.js
const CartService = require("../services/cartService");
const Product = require("../models/product");
const CartViewModel = require("../viewmodels/cartViewModel");
const ApiResponse = require("../responses/apiResponse");

const cartService = new CartService();

class CartController {

    addProduct(req, res) {
        const { name, price, quantity } = req.body;

        if (!name || !price || !quantity) {
            return res.json(ApiResponse.error("Invalid data"));
        }

        const product = new Product(name, price, quantity);
        cartService.addProduct(product);

        return res.json(ApiResponse.success("Product added"));
    }

    removeProduct(req, res) {
        const { index } = req.params;
        cartService.removeProduct(index);

        return res.json(ApiResponse.success("Product removed"));
    }

    getCart(req, res) {
        const { code } = req.query;

        const products = cartService.getCart();
        const totals = cartService.calculateTotals(code);

        const viewModel = new CartViewModel(products, totals);

        return res.json(ApiResponse.success(viewModel));
    }
}

module.exports = new CartController();