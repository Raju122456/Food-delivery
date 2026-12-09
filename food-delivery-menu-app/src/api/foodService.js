// All menu data comes from JSON Server (see db.json + the "server" script in package.json).
// Centralizing fetch calls here keeps components presentation-only and reusable.

const BASE_URL = 'http://localhost:5173/'

export async function getFoods() {
  const res = await fetch(`${BASE_URL}/foods`)
  if (!res.ok) {
    throw new Error(`JSON Server responded with ${res.status}`)
  }
  return res.json()
}
