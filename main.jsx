import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './Header.jsx'
import BuyerHeader from './buyer-heading.jsx'
import CardsSection from './cards-section.jsx'
import Cards from './cards-section2.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <BuyerHeader/>
   <CardsSection/>
   <Cards/>

  </StrictMode>,
)
