import { useState, useRef } from 'react'
import NyanCat from './NyanCat'

function QuestionPage({ onYes }) {
  const [yesScale, setYesScale] = useState(1)
  const [noScale, setNoScale] = useState(1)
  const [nyanCats, setNyanCats] = useState([])
  const [noClickCount, setNoClickCount] = useState(0)
  const audioRef = useRef(null)
  const catIdRef = useRef(0)

  // Global speed multiplier based on NO clicks
  const globalSpeedMultiplier = 1 + noClickCount * 0.1

  const handleNoClick = () => {
    // Grow Yes button by 10%
    setYesScale((prev) => prev * 1.1)
    // Shrink No button by 10%
    setNoScale((prev) => prev * 0.9)
    // Track NO clicks
    const newClickCount = noClickCount + 1
    setNoClickCount(newClickCount)

    // Spawn multiple Nyan cats - start with 3, up to 6
    const numCats = Math.min(3 + Math.floor(newClickCount / 2), 6)
    const directions = ['left', 'right', 'top', 'bottom']
    const newCats = []
    for (let i = 0; i < numCats; i++) {
      newCats.push({
        id: catIdRef.current++,
        direction: directions[Math.floor(Math.random() * directions.length)],
      })
    }
    setNyanCats((prev) => [...prev, ...newCats])

    // Play audio with increasing speed based on NO clicks
    if (audioRef.current) {
      // Speed up by 10% per click, max 3x speed
      audioRef.current.playbackRate = Math.min(1 + newClickCount * 0.15, 4)
      // Only start playing if not already playing
      if (audioRef.current.paused) {
        audioRef.current.currentTime = 4
        audioRef.current.play().catch(() => {
          // Audio play may fail due to browser autoplay policies
        })
      }
    }
  }

  return (
    <div className="question-page">
      <img src="/capoo-tutu-2.png" alt="Capoo" className="heart-icon" />
      <h1>Will you be my Valentine?</h1>
      <div className="buttons-container">
        <button
          className="yes-button"
          style={{ transform: `scale(${yesScale})` }}
          onClick={onYes}
        >
          Yes
        </button>
        <button
          className="no-button"
          style={{ transform: `scale(${noScale})` }}
          onClick={handleNoClick}
        >
          No
        </button>
      </div>

      {/* Nyan cats */}
      {nyanCats.map((cat) => (
        <NyanCat
          key={cat.id}
          direction={cat.direction}
          speedMultiplier={globalSpeedMultiplier}
        />
      ))}

      {/* Audio element */}
      <audio ref={audioRef} src="/nyan-cat.mp3" />
    </div>
  )
}

export default QuestionPage
