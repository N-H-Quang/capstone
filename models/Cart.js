import CartItem from "./CartItem.js";

export default class Cart {
    constructor() {
        this.items = [];
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push(new CartItem(product, 1));
        }
    }
    
    removeItem(productId) {
        this.items = this.items.filter(item => item.product.id != productId);
    }
}