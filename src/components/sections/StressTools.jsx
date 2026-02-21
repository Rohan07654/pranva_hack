import React from 'react'
import { Wind, Smile, Zap, Heart } from 'lucide-react'

const StressTools = () => {
  const tools = [
    {
      id: 1,
      icon: Wind,
      title: 'Breathing Exercise',
      description: 'Calm your mind with guided breathing techniques',
      gradient: 'from-blue-400 to-cyan-500',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=300&fit=crop',
      duration: '5-10 min',
    },
    {
      id: 2,
      icon: Smile,
      title: 'Meditation',
      description: 'Explore mindfulness and inner peace',
      gradient: 'from-purple-400 to-pink-500',
      image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&h=300&fit=crop',
      duration: '10-20 min',
    },
    {
      id: 3,
      icon: Zap,
      title: 'Quick Reset',
      description: 'Instant stress relief in 60 seconds',
      gradient: 'from-emerald-400 to-teal-500',
      image: 'https://images.unsplash.com/photo-1533377439119-baf6e9b63b27?w=300&h=300&fit=crop',
      duration: '1 min',
    },
    {
      id: 4,
      icon: Heart,
      title: 'Motivation Boost',
      description: 'Inspire yourself with positive affirmations',
      gradient: 'from-rose-400 to-red-500',
      image: 'https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=300&h=300&fit=crop',
      duration: '5 min',
    },
  ]

  return (
    <section id="tools" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Stress Management Tools</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Choose from our collection of AI-powered wellness tools designed for you
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <div
              key={tool.id}
              className="group glass rounded-2xl overflow-hidden soft-shadow hover:scale-105 transition cursor-pointer bounce-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className={`h-40 bg-gradient-to-br ${tool.gradient} relative overflow-hidden`}>
                <img
                  src={tool.image}
                  alt={tool.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.gradient} opacity-30 group-hover:opacity-0 transition`}></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-4`}>
                  <tool.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{tool.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{tool.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary dark:text-secondary">⏱️ {tool.duration}</span>
                  <button className="px-3 py-1 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg transition">
                    Start
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass rounded-2xl p-8 text-center soft-shadow">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Personalized</h3>
            <p className="text-gray-600 dark:text-gray-300">AI learns your preferences and adapts recommendations</p>
          </div>

          <div className="glass rounded-2xl p-8 text-center soft-shadow">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Quick Relief</h3>
            <p className="text-gray-600 dark:text-gray-300">Get instant stress relief with guided sessions</p>
          </div>

          <div className="glass rounded-2xl p-8 text-center soft-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Track Progress</h3>
            <p className="text-gray-600 dark:text-gray-300">Monitor your wellness journey with detailed analytics</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StressTools
