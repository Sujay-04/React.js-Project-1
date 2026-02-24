import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Nav from './components/Nav.jsx'
import SideNav from './components/Side-Nav.jsx'
import Center from './components/Center.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <Nav /> 
    <SideNav />
    <Center />
  </>
)
