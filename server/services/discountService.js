class DiscountService {
    applyDiscount(total, code, totalItems) {
        let discount = 0;

        if (code === "DESC10") {
            discount = total * 0.10;
        } else if (code === "DESC20") {
            discount = total * 0.20;
        } else if (total > 500000) {
            discount = total * 0.05;
        } else if (totalItems >= 10) {
            discount = total * 0.07;
        }

        return discount;
    }
}

module.exports = DiscountService;