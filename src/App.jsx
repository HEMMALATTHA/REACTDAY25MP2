// src/App.jsx
import { useState, useCallback } from 'react'
import IncrementButton from './IncrementButton'

export default function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  // ✅ useCallback ensures same function reference between renders
  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1)
  }, [])

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Counter with Memoized Button</h1>

      <h2>Count: {count}</h2>
      <IncrementButton onIncrement={handleIncrement} />

      <hr />

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: '0.5rem', marginTop: '1rem' }}
      />
      <p>Text: {text}</p>
    </div>
  )
}
