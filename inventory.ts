import {Product} from "./Productcat";
import {products} from "./Productcat";

export function filterProductsByCategory(products:Product[], category: string): Product[] 
{
    return products.filter((p) => p.category === category);
}
console.log(filterProductsByCategory(products,"Food"))
