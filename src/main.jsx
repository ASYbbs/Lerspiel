import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GameCanvas } from './game/GameCanvas.jsx'
import './styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GameCanvas />
  </StrictMode>,
)
