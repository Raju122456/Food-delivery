export default function Cart({ items, onClose, onQtyChange, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <h2>Your order</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <p>Your order is empty.</p>
            <span>Add a dish from the menu to get started.</span>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-row-info">
                    <span className="cart-row-name">{item.name}</span>
                    <span className="cart-row-price">₹{item.price} each</span>
                  </div>
                  <div className="qty-stepper">
                    <button onClick={() => onQtyChange(item.id, -1)} aria-label={`Remove one ${item.name}`}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => onQtyChange(item.id, 1)} aria-label={`Add one ${item.name}`}>
                      +
                    </button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name} from order`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-total-row">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button className="checkout-btn">Place order</button>
          </>
        )}
      </aside>
    </div>
  )
}
