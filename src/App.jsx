import { MotionConfig } from 'framer-motion'
import BrandTicker from './sections/BrandTicker.jsx'
import FranchiseSection from './sections/FranchiseSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import MenuSection from './sections/MenuSection.jsx'
import StorySection from './sections/StorySection.jsx'
import StrengthSection from './sections/StrengthSection.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import './App.css'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteHeader />
      <main>
        <HeroSection />
        <BrandTicker />
        <StorySection />
        <MenuSection />
        <StrengthSection />
        <FranchiseSection />
      </main>
      <SiteFooter />
    </MotionConfig>
  )
}

export default App
