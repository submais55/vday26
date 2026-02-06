import { useEffect, useState } from 'react'

function ThankYouPage() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    // Create floating hearts
    const newHearts = []
    for (let i = 0; i < 20; i++) {
      newHearts.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 4,
        size: 1 + Math.random() * 2,
      })
    }
    setHearts(newHearts)
  }, [])

  return (
    <div className="thank-you-page">
      <div className="floating-hearts">
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="floating-heart"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
              fontSize: `${heart.size}rem`,
            }}
          >
            💖
          </span>
        ))}
      </div>
      <h1>YAYYYYYY!!!</h1>
      <img src="/capoo-tutu-3.png" alt="Capoo" className="heart-icon" />
    </div>
  )
}

export default ThankYouPage
