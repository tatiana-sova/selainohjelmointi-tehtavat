// PriceList.js

let priceList = [];

export function setPriceList(thePriceList) {
    priceList = thePriceList;
}

export function getPrice(itemId, quantity) {
    const product = priceList.find(member => member.itemid === itemId);
    if (!product) throw new Error("Product not found");

    return product.prices.filter(item => item.qty <= quantity).at(-1).price * quantity;
}