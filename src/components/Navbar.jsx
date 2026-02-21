import React from 'react'
import { Menu, Moon, Sun, Brain } from 'lucide-react'

const Navbar = ({ darkMode, toggleDarkMode, onMenuClick }) => {
  return (
    <nav className="glass fixed top-0 w-full z-50 border-b border-white/20 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-xl group-hover:scale-110 transition">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="gradient-text text-2xl font-bold hidden sm:inline">MindEase</span>
          </div>

          {/* Center - Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#dashboard" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-secondary transition font-medium">Dashboard</a>
            <a href="#analyzer" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-secondary transition font-medium">Analyzer</a>
            <a href="#tools" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-secondary transition font-medium">Tools</a>
            <a href="#chat" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-secondary transition font-medium">Chat</a>
          </div>

          {/* Right - Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-white/20 dark:bg-white/10 hover:bg-white/40 dark:hover:bg-white/20 transition"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>
            
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg bg-white/20 dark:bg-white/10 hover:bg-white/40 dark:hover:bg-white/20 transition lg:hidden"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
