export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="category-filter" role="tablist" aria-label="Menu categories">
      {categories.map((category) => (
        <button
          key={category}
          role="tab"
          aria-selected={active === category}
          className={`category-tab ${active === category ? 'is-active' : ''}`}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
