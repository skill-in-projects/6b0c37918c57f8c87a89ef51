import { useState } from 'react'

// Each dish is for one kind of guest only: 'human' dishes are bird meat (served by the waiters),
// 'bird' dishes are bird food.
const MENU = [
  { id: 'roast-chicken', name: 'Roast Chicken', price: 14, for: 'human' },
  { id: 'duck-confit', name: 'Duck Confit', price: 22, for: 'human' },
  { id: 'turkey-club', name: 'Turkey Club', price: 11, for: 'human' },
  { id: 'chicken-wings', name: 'Chicken Wings', price: 9, for: 'human' },
  { id: 'goose-ragu', name: 'Goose Ragu', price: 19, for: 'human' },
  { id: 'millet-mix', name: 'Millet Mix', price: 3, for: 'bird' },
  { id: 'sunflower-seeds', name: 'Sunflower Seeds', price: 4, for: 'bird' },
  { id: 'mealworm-snack', name: 'Mealworm Snack', price: 5, for: 'bird' },
  { id: 'berry-bowl', name: 'Berry Bowl', price: 4, for: 'bird' },
  { id: 'nectar-sip', name: 'Nectar Sip', price: 2, for: 'bird' },
]

const GUESTS = {
  human: { label: 'Human guest', emoji: '🧑', menuTitle: 'Bird meat, from the waiters' },
  bird: { label: 'Bird guest', emoji: '🐦', menuTitle: 'Bird food, for birds only' },
}

const MAX_SEATS = 6

// The rule in one place: a guest can only order dishes meant for their kind.
const canOrder = (seat, dish) => dish.for === seat.type

const seatTotal = (seat) =>
  Object.entries(seat.items).reduce((sum, [dishId, qty]) => {
    const dish = MENU.find((item) => item.id === dishId)
    return sum + dish.price * qty
  }, 0)

export default function Restaurant() {
  // Page state only: the table is cleared when the page reloads.
  const [seats, setSeats] = useState([
    { id: 1, type: 'human', items: {} },
    { id: 2, type: 'bird', items: {} },
  ])

  function addSeat(type) {
    setSeats((current) => {
      if (current.length >= MAX_SEATS) return current
      const newId = Math.max(0, ...current.map((seat) => seat.id)) + 1
      return [...current, { id: newId, type, items: {} }]
    })
  }

  function removeSeat(seatId) {
    setSeats((current) => current.filter((seat) => seat.id !== seatId))
  }

  function clearOrder(seatId) {
    setSeats((current) => current.map((seat) => (seat.id === seatId ? { ...seat, items: {} } : seat)))
  }

  function addDish(seatId, dish) {
    setSeats((current) =>
      current.map((seat) => {
        if (seat.id !== seatId || !canOrder(seat, dish)) return seat
        return { ...seat, items: { ...seat.items, [dish.id]: (seat.items[dish.id] || 0) + 1 } }
      }),
    )
  }

  const tableTotal = seats.reduce((sum, seat) => sum + seatTotal(seat), 0)

  return (
    <main className="page">
      <h1>Bird Restaurant</h1>
      <p className="lead">
        Human guests can only order bird meat, and bird guests can only order bird food. Nothing crosses over.
      </p>
      <div className="actions">
        <button type="button" onClick={() => addSeat('human')} disabled={seats.length >= MAX_SEATS}>
          Add human guest
        </button>
        <button type="button" onClick={() => addSeat('bird')} disabled={seats.length >= MAX_SEATS}>
          Add bird guest
        </button>
      </div>
      <p className="table-total">Table total: ${tableTotal}</p>
      {seats.length === 0 && <p className="muted">The table is empty. Add a guest to start.</p>}
      <div className="seat-grid">
        {seats.map((seat, index) => {
          const guest = GUESTS[seat.type]
          const dishes = MENU.filter((dish) => canOrder(seat, dish))
          const orders = Object.entries(seat.items)
          return (
            <article className="seat-card" key={seat.id}>
              <div className="seat-face" aria-hidden="true">{guest.emoji}</div>
              <h2>Seat {index + 1}</h2>
              <p className="muted">{guest.label}: {guest.menuTitle}</p>
              <div className="menu-list">
                {dishes.map((dish) => (
                  <button key={dish.id} type="button" className="menu-item" onClick={() => addDish(seat.id, dish)}>
                    <span>{dish.name}</span>
                    <span>${dish.price}</span>
                  </button>
                ))}
              </div>
              <ul className="order-list">
                {orders.length === 0 && <li className="muted">No order yet</li>}
                {orders.map(([dishId, qty]) => {
                  const dish = MENU.find((item) => item.id === dishId)
                  return <li key={dishId}>{qty} × {dish.name}</li>
                })}
              </ul>
              <p className="bill">Bill: ${seatTotal(seat)}</p>
              <div className="actions">
                <button type="button" onClick={() => clearOrder(seat.id)}>Clear order</button>
                <button type="button" onClick={() => removeSeat(seat.id)}>Remove guest</button>
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}
