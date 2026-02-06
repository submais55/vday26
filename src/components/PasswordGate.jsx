import { useState } from 'react'

const CORRECT_PASSWORD = '010525'

function PasswordGate({ onSuccess }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === CORRECT_PASSWORD) {
      onSuccess()
    } else {
      setError('BOOOOOOO! Wrong password!')
      setPassword('')
    }
  }

  return (
    <div className="password-gate">
      <img src="/capoo-tutu.png" alt="Capoo" className="heart-icon" />
      <h1>When was our first ever date?</h1>
      <h3>Enter the date in this format: DD/MM/YY</h3>
      <form className="password-form" onSubmit={handleSubmit}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password..."
          autoFocus
        />
        <button type="submit">Enter</button>
      </form>
      {error && <p className="error-message">{error}</p>}
    </div>
  )
}

export default PasswordGate
