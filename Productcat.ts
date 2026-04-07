export interface Product {
    id: number,
    name: string,
    price: string
    category: string;

}
export const products: Product[] = [
    { id: 1, name: "Laptop", price: "12000", category: "Electronics" },
    { id: 2, name: "Noodles", price: "50", category: "Food" },
    { id: 3, name: "mouse", price: "120", category: "Electronics" },
    { id: 4, name: "Bread", price: "20", category: "Food" }
]

