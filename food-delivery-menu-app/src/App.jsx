import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import FoodList from './components/FoodList.jsx'
import Cart from './components/Cart.jsx'
import Footer from './components/Footer.jsx'
import { getFoods } from './api/foodService.js'

export default function App() {
  const [foods, setFoods] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [isCartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    getFoods()
      .then((data) => {
        setFoods(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const categories = useMemo(
    () => ['All', ...new Set(foods.map((food) => food.category))],
    [foods]
  )

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const inCategory = activeCategory === 'All' || food.category === activeCategory
      const matchesSearch = food.name.toLowerCase().includes(search.toLowerCase())
      return inCategory && matchesSearch
    })
  }, [foods, search, activeCategory])

  function addToCart(food) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === food.id)
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...food, qty: 1 }]
    })
    setCartOpen(true)
  }

  function changeQty(id, delta) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    )
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="app-shell">
      <Header cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      <main className="main-content">
        <section className="hero-band">
          <h1>Good food, ordered simply.</h1>
          <p>Fresh off the menu, fetched straight from the kitchen's database.</p>
          <SearchBar value={search} onChange={setSearch} />
        </section>

        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onSelect={setActiveCategory}
        />

        {status === 'loading' && <p className="status-msg">Loading the menu…</p>}

        {status === 'error' && (
          <p className="status-msg status-error">
            Couldn't reach JSON Server. Run <code>npm run server</code> in a second
            terminal, then refresh.
          </p>
        )}

        {status === 'ready' && <FoodList foods={filteredFoods} onAddToCart={addToCart} />}
      </main>

      <Footer />

      {isCartOpen && (
        <Cart
          items={cart}
          onClose={() => setCartOpen(false)}
          onQtyChange={changeQty}
          onRemove={removeFromCart}
        />
      )}
    </div>
  )
}
