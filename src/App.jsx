import React from 'react'
import NavbarComponents from './components/NavbarComponents'
import HeroSectionComponents from './components/HeroSectionComponents'
import DetailsSectionComponents from './components/DetailsSectionComponents'
import ExcellenceSectionComponents from './components/ExcellenceSectionComponents'

const App = () => {
  return (
    <div>
      {/* Navbar */}
      <NavbarComponents/>
      {/* Hero Section */}
      <HeroSectionComponents/>
      {/* Details Section */}
      <DetailsSectionComponents/>
      {/* Excellence Section */}
      <ExcellenceSectionComponents/>
    </div>
  )
}

export default App