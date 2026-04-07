"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterProductsByCategory = filterProductsByCategory;
var Productcat_1 = require("./Productcat");
function filterProductsByCategory(products, category) {
    return products.filter(function (p) { return p.category === category; });
}
console.log(filterProductsByCategory(Productcat_1.products, "Food"));
