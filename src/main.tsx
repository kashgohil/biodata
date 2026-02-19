import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BiodataProvider } from './context/BiodataContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BiodataProvider>
      <App />
    </BiodataProvider>
  </StrictMode>,
)
