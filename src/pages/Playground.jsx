import { useState } from 'react'

const START_PETS = [
  { id: 'mochi', name: 'Mochi', kind: 'Cat', emoji: '🐱', happy: 70, full: 60 },
  { id: 'biscuit', name: 'Biscuit', kind: 'Dog', emoji: '🐶', happy: 80, full: 50 },
  { id: 'pip', name: 'Pip', kind: 'Rabbit', emoji: '🐰', happy: 60, full: 75 },
]

// How each action changes the two meters (kept between 0 and 100).
const ACTIONS = [
  { label: 'Pet', happy: 10, full: 0 },
  { label: 'Feed', happy: 0, full: 15 },
  { label: 'Play', happy: 15, full: -10 },
]

const clamp = (value) => Math.max(0, Math.min(100, value))

export default function Playground() {
  // Page state only: changes are lost when the page reloads.
  const [pets, setPets] = useState(START_PETS)

  function act(petId, action) {
    setPets((current) =>
      current.map((pet) =>
        pet.id === petId
          ? { ...pet, happy: clamp(pet.happy + action.happy), full: clamp(pet.full + action.full) }
          : pet,
      ),
    )
  }

  return (
    <main className="page">
      <h1>Playground</h1>
      <p className="note">Not saved yet: upgrade to keep your changes</p>
      <div className="pet-grid">
        {pets.map((pet) => (
          <article className="pet-card" key={pet.id}>
            <div className="pet-face" aria-hidden="true">{pet.emoji}</div>
            <h2>{pet.name}</h2>
            <p className="muted">{pet.kind}</p>
            <Meter label="Happy" value={pet.happy} />
            <Meter label="Full" value={pet.full} />
            <div className="actions">
              {ACTIONS.map((action) => (
                <button key={action.label} type="button" onClick={() => act(pet.id, action)}>
                  {action.label}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

function Meter({ label, value }) {
  return (
    <div className="meter">
      <span>{label}</span>
      <div className="meter-track">
        <div className="meter-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
