// PriceList_CommonJS.js

module.exports = { setPriceList, getPrice };

let priceList = [];

function setPriceList(thePriceList) {
    priceList = thePriceList;
}

function getPrice(itemId, quantity) {
    const product = priceList.find(member => member.itemid === itemId);
    if (!product) throw new Error("Product not found");

    return product.prices.filter(item => item.qty <= quantity).at(-1).price * quantity;
}