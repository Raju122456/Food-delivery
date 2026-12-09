export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search the menu — biryani, pizza, chai…"
        aria-label="Search the menu"
      />
    </div>
  )
}
