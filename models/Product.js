export default class Product {
    constructor(_id, _name, _price, _screen, _blackCamera, _frontCamera, _img, _desc, _type) {
        this.id = _id;
        this.name = _name;
        this.price = _price;
        this.screen = _screen;
        this.blackCamera = _blackCamera;
        this.frontCamera = _frontCamera;
        this.img = _img;
        this.desc = _desc;
        this.type = _type;
    }

    getPriceFormatted(currency = 'Rs') {
        try {
            const n = Number(this.price);
            if (Number.isFinite(n)) {
                return n.toLocaleString() + ' ' + currency;
            }
        } catch (e) {

        }
        return this.price + ' ' + currency;
    }

    renderCardHtml() {
        return `
        <div class="product" data-id="${this.id}" data-type="${this.type}">
                <img src="${this.img}"
                    alt="${this.name}" class="product-img" />

                <div class="price-block">
                    <div class="price-current">$${this.price}</div>
                </div>

                <h3 class="product-title">${this.name}</h3>
                <p class="desc">${this.desc}</p> 
                <button class="add-to-cart" onclick="addItemToCart(${this.id})">Add to Cart</button>
            </div>
        `;
    }
}