// src/IncrementButton.jsx
import React from 'react'

function IncrementButton({ onIncrement }) {
  console.log('🔁 Button rendered')
  return (
    <button onClick={onIncrement} style={{ padding: '0.5rem', marginTop: '1rem' }}>
      Increment
    </button>
  )
}

export default React.memo(IncrementButton)
