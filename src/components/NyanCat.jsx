import { useMemo } from 'react'

function NyanCat({ fromRight, speedMultiplier = 1 }) {
  // Generate random values once when component mounts
  const randomValues = useMemo(() => {
    const startY = Math.random() * 80 + 5 // 5-85% from top (wider range)
    const angle = Math.random() * 40 - 20 // -20 to +20 degrees (more diagonal)
    const baseDuration = Math.random() * 2 + 1.5 // 1.5-3.5 seconds base
    const size = Math.random() * 200 + 150 // 150-350px (random size)
    return { startY, angle, baseDuration, size }
  }, [])

  // Apply speed multiplier to duration (faster = shorter duration)
  const duration = randomValues.baseDuration / speedMultiplier

  const style = {
    '--start-y': `${randomValues.startY}vh`,
    '--angle': `${fromRight ? -randomValues.angle : randomValues.angle}deg`,
    '--duration': `${duration}s`,
    '--vertical-travel': `${randomValues.angle * 3}vh`,
    '--direction': fromRight ? 'reverse' : 'normal',
    '--flip': fromRight ? 'scaleX(-1)' : 'scaleX(1)',
    '--size': `${randomValues.size}px`,
  }

  return (
    <div className="nyan-cat" style={style}>
      <img src="/nyan-cat.svg" alt="Nyan Cat" />
    </div>
  )
}

export default NyanCat
