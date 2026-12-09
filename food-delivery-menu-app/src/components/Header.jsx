export default function Header({ cartCount, onCartClick }) {
  return (
    <header className="site-header">
      <span className="wordmark">TastyGo</span>
      <button className="cart-btn" onClick={onCartClick} aria-label="Open cart">
        Cart
        <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  )
}
