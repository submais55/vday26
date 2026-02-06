import { useMemo } from 'react'

function NyanCat({ direction = 'left', speedMultiplier = 1 }) {
  // Generate random values once when component mounts
  const randomValues = useMemo(() => {
    const baseDuration = Math.random() * 2 + 1.5 // 1.5-3.5 seconds base
    const size = Math.random() * 200 + 150 // 150-350px (random size)

    if (direction === 'left' || direction === 'right') {
      // Horizontal cats: random Y position and angle
      const startY = Math.random() * 80 + 5 // 5-85% from top
      const angle = Math.random() * 40 - 20 // -20 to +20 degrees
      return { startY, angle, baseDuration, size, startX: 0, endX: 0 }
    } else {
      // Vertical cats (top/bottom): random X position and horizontal drift
      const startX = Math.random() * 80 + 10 // 10-90% from left
      const horizontalDrift = (Math.random() - 0.5) * 40 // -20vw to +20vw drift
      const endX = startX + horizontalDrift
      // Angle based on direction of travel
      const angle = direction === 'top'
        ? 90 + (horizontalDrift * 1.5) // Point downward with drift angle
        : -90 + (horizontalDrift * 1.5) // Point upward with drift angle
      return { startX, endX, angle, baseDuration, size, startY: 0 }
    }
  }, [direction])

  // Apply speed multiplier to duration (faster = shorter duration)
  const duration = randomValues.baseDuration / speedMultiplier

  const getStyle = () => {
    if (direction === 'left' || direction === 'right') {
      const fromRight = direction === 'right'
      return {
        '--start-y': `${randomValues.startY}vh`,
        '--angle': `${fromRight ? -randomValues.angle : randomValues.angle}deg`,
        '--duration': `${duration}s`,
        '--vertical-travel': `${randomValues.angle * 3}vh`,
        '--direction': fromRight ? 'reverse' : 'normal',
        '--flip': fromRight ? 'scaleX(-1)' : 'scaleX(1)',
        '--size': `${randomValues.size}px`,
      }
    } else {
      // Top or bottom direction
      const fromTop = direction === 'top'
      return {
        '--start-x': `${randomValues.startX}vw`,
        '--end-x': `${randomValues.endX}vw`,
        '--angle': `${randomValues.angle}deg`,
        '--duration': `${duration}s`,
        '--fly-animation': fromTop ? 'fly-from-top' : 'fly-from-bottom',
        '--flip': 'scaleX(1)',
        '--size': `${randomValues.size}px`,
      }
    }
  }

  return (
    <div className={`nyan-cat direction-${direction}`} style={getStyle()}>
      <img src="/nyan-cat.svg" alt="Nyan Cat" />
    </div>
  )
}

export default NyanCat
