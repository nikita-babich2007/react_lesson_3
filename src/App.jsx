import { useState } from 'react'
import DeletionTimer from './components/DeletionTimer/DeletionTimer';

function App() {
  const [isActive, setIsActive] = useState(true);

  return (
    <>
      {isActive && <DeletionTimer setIsActive={setIsActive} />}
      
      <button onClick={() => setIsActive(!isActive)}>
        {isActive ? "Деактивувати" : "Активувати"}
      </button>
    </>
  )
}

export default App
