
function ProductCard({ product }) {
    return (
            <div className="productCard">
            <img src={product.image} alt={product.name} />
            <div className="productInfo">
                <p className="category">{product.category}</p>
                <h3 className="prodcutName">{product.name}</h3>
                <p className="price">{product.price}</p>
                <span className={product.stock ? "inStock" : "outStock"}>
                {product.stock ? "In Stock" : "Out of Stock"}
                </span>

            </div>
            </div>
    );
}
export default ProductCard;
