import products from "./products.json";
import ProductCard from "./ProductCard.jsx"

function Cards() {
    return (
        <div className="Card">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    );
}
export default Cards