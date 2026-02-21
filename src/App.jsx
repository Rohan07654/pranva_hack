import React, { useState } from 'react'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import HeroSection from '@/components/sections/HeroSection'
import Dashboard from '@/components/sections/Dashboard'
import MoodAnalyzer from '@/components/sections/MoodAnalyzer'
import ChatbotUI from '@/components/sections/ChatbotUI'
import StressTools from '@/components/sections/StressTools'
import MoodTracking from '@/components/sections/MoodTracking'
import EmergencySection from '@/components/sections/EmergencySection'
import Footer from '@/components/Footer'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (!darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen`}>
      <div className="bg-gradient-to-br from-white via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
        <Navbar 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} />
          
          <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : ''}`}>
            <div className="page-enter">
              <HeroSection />
              <Dashboard />
              <MoodAnalyzer />
              <ChatbotUI />
              <StressTools />
              <MoodTracking />
              <EmergencySection />
              <Footer />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
