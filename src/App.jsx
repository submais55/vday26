import { useState } from 'react'
import PasswordGate from './components/PasswordGate'
import QuestionPage from './components/QuestionPage'
import ThankYouPage from './components/ThankYouPage'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)

  if (!isAuthenticated) {
    return <PasswordGate onSuccess={() => setIsAuthenticated(true)} />
  }

  if (showThankYou) {
    return <ThankYouPage />
  }

  return <QuestionPage onYes={() => setShowThankYou(true)} />
}

export default App
