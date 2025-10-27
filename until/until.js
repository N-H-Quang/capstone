import Product from "../models/Product.js";

export const ProductListMapping = (data) => {
    return data && Array.isArray(data) && data.map(item => new Product(
        item.id,
        item.name,
        item.price,
        item.screen,
        item.blackCamera,
        item.frontCamera,
        item.img,
        item.desc,
        item.type
    ));
};