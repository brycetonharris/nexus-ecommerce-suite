function ProductCard({ product, addToCart, openModal, toggleWishlist, wishlist }) {
  const isFavorited = wishlist.some((item) => item.id === product.id);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>{product.shortDescription}</p>
      <p>${product.price.toFixed(2)}</p>
      <p>Stock: {product.stock}</p>

      <button onClick={() => openModal(product)}>
        Quick View
      </button>

      <button onClick={() => toggleWishlist(product)}>
        {isFavorited ? "★ Remove Favorite" : "☆ Add to Wishlist"}
      </button>

      <button
        onClick={() => addToCart(product)}
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
