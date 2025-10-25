import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

console.log('🚀 Admin app starting...')
console.log('Root element:', document.getElementById('root'))

const root = createRoot(document.getElementById('root') as HTMLElement)
console.log('✅ Root created')

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
console.log('✅ App rendered')
