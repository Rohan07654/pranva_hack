import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const MoodTracking = () => {
  const lineData = [
    { day: 'Mon', mood: 65, stress: 35 },
    { day: 'Tue', mood: 72, stress: 28 },
    { day: 'Wed', mood: 68, stress: 32 },
    { day: 'Thu', mood: 75, stress: 25 },
    { day: 'Fri', mood: 78, stress: 22 },
    { day: 'Sat', mood: 82, stress: 18 },
    { day: 'Sun', mood: 80, stress: 20 },
  ]

  const barData = [
    { activity: 'Meditation', sessions: 12, score: 85 },
    { activity: 'Breathing', sessions: 8, score: 72 },
    { activity: 'Journaling', sessions: 15, score: 88 },
    { activity: 'Exercise', sessions: 10, score: 90 },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Your Mood Tracking</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Monitor your emotional well-being over time with our advanced analytics
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Line Chart */}
          <div className="glass rounded-2xl p-8 soft-shadow">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Mood & Stress Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis stroke="rgba(100,100,100,0.5)" />
                <YAxis stroke="rgba(100,100,100,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="mood"
                  stroke="#14B8A6"
                  strokeWidth={3}
                  dot={{ fill: '#14B8A6', r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Mood"
                />
                <Line
                  type="monotone"
                  dataKey="stress"
                  stroke="#EC4899"
                  strokeWidth={3}
                  dot={{ fill: '#EC4899', r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Stress"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="glass rounded-2xl p-8 soft-shadow">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Activity Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis stroke="rgba(100,100,100,0.5)" />
                <YAxis stroke="rgba(100,100,100,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="score" fill="#6366F1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          <div className="glass rounded-2xl p-6 text-center soft-shadow">
            <p className="text-3xl font-bold gradient-text">89%</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Mood Improvement</p>
          </div>
          <div className="glass rounded-2xl p-6 text-center soft-shadow">
            <p className="text-3xl font-bold gradient-text">127</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Sessions Completed</p>
          </div>
          <div className="glass rounded-2xl p-6 text-center soft-shadow">
            <p className="text-3xl font-bold gradient-text">42 hrs</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Time Invested</p>
          </div>
          <div className="glass rounded-2xl p-6 text-center soft-shadow">
            <p className="text-3xl font-bold gradient-text">⭐ 4.9</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Your Rating</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MoodTracking
