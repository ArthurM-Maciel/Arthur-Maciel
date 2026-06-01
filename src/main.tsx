import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootEl = document.getElementById('root')

if (!rootEl) {
  document.body.innerHTML = '<p style="color:red;font-family:monospace;padding:2rem">ERRO: elemento #root não encontrado</p>'
} else {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>
    )
  } catch (err) {
    rootEl.innerHTML = `<pre style="color:#f87171;background:#1a0010;padding:2rem;font-family:monospace;font-size:0.85rem;white-space:pre-wrap">ERRO AO INICIAR:\n${err}</pre>`
  }
}
