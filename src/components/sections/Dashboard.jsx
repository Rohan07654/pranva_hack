import React from 'react'
import { Smile, Brain, TrendingDown, Activity } from 'lucide-react'

const Dashboard = () => {
  return (
    <section id="dashboard" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 page-enter">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Your Wellness Dashboard</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Real-time insights into your mental health with our advanced AI analytics
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stress Level Card */}
          <div className="glass rounded-2xl p-6 soft-shadow hover:scale-105 transition cursor-pointer bounce-in" style={{ animationDelay: '0s' }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Stress Level</p>
                <p className="text-3xl font-bold gradient-text mt-2">32%</p>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 text-white">
                <TrendingDown className="w-6 h-6" />
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full w-1/3"></div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">↓ 15% from last week</p>
          </div>

          {/* Current Mood Card */}
          <div className="glass rounded-2xl p-6 soft-shadow hover:scale-105 transition cursor-pointer bounce-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Current Mood</p>
                <div className="flex gap-2 mt-3">
                  <span className="text-3xl cursor-pointer hover:scale-125 transition">😊</span>
                  <span className="text-3xl cursor-pointer hover:scale-125 transition opacity-40">😌</span>
                  <span className="text-3xl cursor-pointer hover:scale-125 transition opacity-40">😴</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
                <Smile className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Mental Health Score */}
          <div className="glass rounded-2xl p-6 soft-shadow hover:scale-105 transition cursor-pointer bounce-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Health Score</p>
                <p className="text-3xl font-bold gradient-text mt-2">78/100</p>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 text-white">
                <Brain className="w-6 h-6" />
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Excellent progress!</p>
          </div>

          {/* Activity Streak */}
          <div className="glass rounded-2xl p-6 soft-shadow hover:scale-105 transition cursor-pointer bounce-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Activity Streak</p>
                <p className="text-3xl font-bold gradient-text mt-2">12 Days</p>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-pink-400 to-rose-500 text-white">
                <Activity className="w-6 h-6" />
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">🔥 Keep it up!</p>
          </div>
        </div>

        {/* Suggestions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div className="glass rounded-2xl p-8 soft-shadow border-l-4 border-primary">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">📚 Suggestion for Today</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Your stress levels are slightly elevated. Try our 10-minute breathing exercise to bring your mind to a calm state.
            </p>
            <button className="mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:scale-105 transition">
              Start Exercise
            </button>
          </div>

          <div className="glass rounded-2xl p-8 soft-shadow border-l-4 border-secondary">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">⏰ Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-300">Meditation Session</span>
                <span className="text-gray-500 dark:text-gray-400">2 hours ago</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-300">Mood Check-in</span>
                <span className="text-gray-500 dark:text-gray-400">4 hours ago</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-300">Breathing Exercise</span>
                <span className="text-gray-500 dark:text-gray-400">Yesterday</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
