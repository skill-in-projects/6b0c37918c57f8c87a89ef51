import { useState } from 'react'

// The first message from Chirp is written here, so the chat starts without a call.
const GREETING = {
  role: 'waiter',
  text: "Welcome to the Bird Restaurant! I'm Chirp, your waiter bird. Ask me anything about the menu.",
}

const FALLBACK_ERROR = 'Chirp is unavailable right now. Please try again later.'

export default function Waiter() {
  // Page state only: the chat is cleared when the page reloads.
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  async function send(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text || sending) return

    const history = messages.slice(-10)
    setMessages((current) => [...current, { role: 'guest', text }])
    setInput('')
    setError('')
    setSending(true)

    try {
      const response = await fetch(`${window.CONFIG?.API_URL ?? ''}/api/chat/waiter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
      })
      const data = await response.json().catch(() => ({}))
      if (response.ok) {
        setMessages((current) => [...current, { role: 'waiter', text: data.reply }])
      } else {
        setError(data.error || FALLBACK_ERROR)
      }
    } catch {
      setError('Chirp could not be reached. Please check your connection and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="page">
      <h1>Ask the Waiter</h1>
      <p className="lead">Chat with Chirp, our waiter bird, about the menu and what to order.</p>
      <section className="chat">
        <div className="chat-log" aria-live="polite">
          {messages.map((message, index) => (
            <div key={index} className={`chat-bubble ${message.role}`}>
              <span className="chat-name">{message.role === 'guest' ? 'You' : 'Chirp 🐦'}</span>
              <p>{message.text}</p>
            </div>
          ))}
          {sending && <p className="muted">Chirp is writing back...</p>}
        </div>
        {error && <p className="chat-error">{error}</p>}
        <form className="chat-form" onSubmit={send}>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask Chirp about the menu"
            maxLength={500}
            aria-label="Your message to Chirp"
          />
          <button type="submit" disabled={sending || input.trim() === ''}>Send</button>
        </form>
      </section>
    </main>
  )
}
