interface Product {
    id: number,
    name: string,
    company: string
    inStock: boolean;

}
const laptop: Product = {
    id: 101,
    name: "Laptop",
    company: "Dell",
    inStock: true
}
console.log(laptop);
