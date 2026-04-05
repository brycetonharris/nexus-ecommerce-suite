function Navbar({ totalItems, finalTotal, wishlistCount }) {
  return (
    <nav className="navbar">
      <h1>Nexus E-Commerce Suite</h1>
      <div className="cart-summary">
        <p>Items: {totalItems}</p>
        <p>Total: ${finalTotal.toFixed(2)}</p>
        <p>Wishlist: {wishlistCount}</p>
      </div>
    </nav>
  );
}

export default Navbar;
