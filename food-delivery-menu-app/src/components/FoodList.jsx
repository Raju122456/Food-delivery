import FoodCard from './FoodCard.jsx'

export default function FoodList({ foods, onAddToCart }) {
  if (foods.length === 0) {
    return (
      <div className="empty-state">
        <p>Nothing matches that search.</p>
        <span>Try a different dish or clear the filter.</span>
      </div>
    )
  }

  return (
    <div className="food-grid">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}
