function Header({ cartCount }) {
  return (
    <header className="header">
      <h1 className="logo">🛍️ Product Dashboard</h1>

      <div className="cart">
        🛒 Cart: {cartCount}
      </div>
    </header>
  );
}

export default Header;