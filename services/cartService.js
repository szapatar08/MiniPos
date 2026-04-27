const ICartService = require("../interfaces/ICartService");
const DiscountService = require("./discountService");

class CartService extends ICartService {
    constructor() {
        super();
        this.products = [];
        this.discountService = new DiscountService();
    }

    addProduct(product) {
        this.products.push(product);
    }

    removeProduct(index) {
        this.products.splice(index, 1);
    }

    getCart() {
        return this.products;
    }

    calculateTotals(code = "") {
        let subtotal = this.products.reduce((acc, p) => acc + p.getSubtotal(), 0);
        let iva = subtotal * 0.19;
        let totalBeforeDiscount = subtotal + iva;

        let totalItems = this.products.reduce((acc, p) => acc + p.quantity, 0);

        let discount = this.discountService.applyDiscount(
            totalBeforeDiscount,
            code,
            totalItems
        );

        let total = totalBeforeDiscount - discount;

        return {
            subtotal,
            iva,
            discount,
            total
        };
    }
}

module.exports = CartService;