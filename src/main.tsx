import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './styles/global.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Пререндерена сторінка гідрується, dev-сервер рендерить з нуля.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
