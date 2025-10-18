import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './components/common/Navbar.jsx'
import Footer from './components/common/Footer.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <>
  <AuthProvider>
    <BrowserRouter>
      <Navbar/>
      <App />
      <Footer/>
    </BrowserRouter>
  </AuthProvider>
  </>
)
