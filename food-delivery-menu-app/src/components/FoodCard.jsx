export default function FoodCard({ food, onAddToCart }) {
  const { id, name, price, image, rating, veg, description } = food

  return (
    <article className="food-card">
      <div className="food-card-id">#{String(id).padStart(3, '0')}</div>

      <div className="food-card-media">
        <img src={image} alt={name} loading="lazy" />
        <span
          className={`diet-indicator ${veg ? 'veg' : 'nonveg'}`}
          title={veg ? 'Vegetarian' : 'Non-vegetarian'}
        >
          <span className="diet-dot" />
        </span>
      </div>

      <div className="food-card-body">
        <h3>{name}</h3>
        <p className="food-card-desc">{description}</p>

        <div className="food-card-footer">
          <span className="rating">{rating.toFixed(1)} ★</span>
          <span className="price">₹{price}</span>
        </div>

        <button className="add-btn" onClick={() => onAddToCart(food)}>
          Add to order
        </button>
      </div>
    </article>
  )
}
