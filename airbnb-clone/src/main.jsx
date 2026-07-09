import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import './index.css'
import './styles/polish.css'
import './styles/phase3c.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3500,
        style: {
          borderRadius: '12px',
          fontSize: '0.95rem',
        },
        success: {
          style: {
            background: '#fff',
            color: '#222',
          },
          iconTheme: {
            primary: '#008a05',
            secondary: '#fff',
          },
        },
        error: {
          style: {
            background: '#fff',
            color: '#222',
          },
          iconTheme: {
            primary: '#c13515',
            secondary: '#fff',
          },
        },
      }}
    />
  </StrictMode>,
)
