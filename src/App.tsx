import { useState } from 'react'
import Header from './Components/Header'
import Navigation from './Components/Navigation'
import Services from './Components/Services'
import HomeDiagram from './Components/HomeDiagram'
import Impact from './Components/Impact'
import SolarPowerCalculator from './Components/SolarPowerCalculator'
import Testimonials from './Components/Testimonials'
import VideoBreak from './Components/VideoBreak'
import Inquiry from './Components/Inquiry'
import './App.css'

function App() {
  const [isDark, setIsDark] = useState(true)

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? 'bg-night text-white' : 'bg-white text-night'}`}>
      <Navigation isDark={isDark} onToggleTheme={() => setIsDark((dark) => !dark)} />
      <main>
        <Header isDark={isDark} />
        <Services isDark={isDark} />
        <HomeDiagram isDark={isDark} />
        <Impact isDark={isDark} />
        <SolarPowerCalculator isDark={isDark} />
        <Testimonials isDark={isDark} />
        <VideoBreak isDark={isDark} />
        <Inquiry isDark={isDark} />
      </main>
    </div>
  )
}

export default App
