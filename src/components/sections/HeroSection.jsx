import React from 'react'
import { ArrowRight, Zap } from 'lucide-react'

const HeroSection = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-float space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 rounded-full border border-primary/20 dark:border-primary/40">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold gradient-text">AI-Powered Wellness</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
              <span className="gradient-text">Take Control</span>
              <br />
              <span className="text-gray-900 dark:text-white">of Your Stress</span>
              <br />
              <span className="gradient-text">with AI</span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg">
              MindEase uses advanced AI to analyze your mood, provide personalized stress management techniques, and guide you towards better mental wellness.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-gradient px-8 py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 hover:scale-105 transition">
                Start Checking Your Mood
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 rounded-xl font-semibold border-2 border-primary text-primary dark:text-secondary dark:border-secondary hover:bg-primary/10 dark:hover:bg-secondary/10 transition">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold gradient-text">98%</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">User Happy</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold gradient-text">50K+</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Active Users</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold gradient-text">24/7</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Support</p>
              </div>
            </div>
          </div>

          {/* Right - Illustration */}
          <div className="relative h-96 sm:h-[500px] animate-float">
            {/* Gradient orbs */}
            <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-primary/30 to-purple-500/30 rounded-full blur-3xl dark:from-primary/40 dark:to-purple-500/40"></div>
            <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-br from-secondary/30 to-teal-500/30 rounded-full blur-3xl dark:from-secondary/40 dark:to-teal-500/40"></div>

            {/* Main illustration box */}
            <div className="relative h-full glass rounded-3xl border-2 border-white/30 dark:border-white/10 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary via-purple-500 to-secondary rounded-full opacity-80 blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop"
                  alt="Meditation illustration"
                  className="w-48 h-48 rounded-2xl object-cover mx-auto opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
