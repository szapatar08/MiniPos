class CartViewModel {
    constructor(products, totals) {
        this.products = products.map(p => ({
            name: p.name,
            price: p.price,
            quantity: p.quantity,
            subtotal: p.getSubtotal()
        }));

        this.subtotal = totals.subtotal;
        this.iva = totals.iva;
        this.discount = totals.discount;
        this.total = totals.total;
    }
}

module.exports = CartViewModel;