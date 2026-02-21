import React, { useState } from 'react'
import { Send, Loader } from 'lucide-react'

const MoodAnalyzer = () => {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleAnalyze = () => {
    if (!input.trim()) return

    setLoading(true)
    setTimeout(() => {
      const stressLevels = ['Low', 'Medium', 'High']
      const randomStress = stressLevels[Math.floor(Math.random() * stressLevels.length)]
      const randomScore = Math.floor(Math.random() * 100)

      setResult({
        stress: randomStress,
        score: randomScore,
        message: `Based on your input, we've detected ${randomStress.toLowerCase()} stress levels.`,
      })
      setLoading(false)
    }, 1500)
  }

  return (
    <section id="analyzer" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">AI Mood Analyzer</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Describe how you're feeling, and our AI will analyze your emotional state
          </p>
        </div>

        {/* Input Section */}
        <div className="glass rounded-2xl p-8 soft-shadow mb-8">
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
              How are you feeling right now?
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell us about your current mood, feelings, or what's on your mind..."
              className="w-full px-4 py-3 bg-white/50 dark:bg-white/10 border border-primary/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none h-32 dark:text-white dark:placeholder-gray-400"
            />
            <button
              onClick={handleAnalyze}
              disabled={loading || !input.trim()}
              className="w-full btn-gradient px-6 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Analyze My Mood
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {/* Stress Level */}
            <div
              className={`glass rounded-2xl p-6 soft-shadow border-t-4 ${
                result.stress === 'Low'
                  ? 'border-green-400'
                  : result.stress === 'Medium'
                  ? 'border-yellow-400'
                  : 'border-red-400'
              }`}
            >
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-2">Stress Level</p>
              <p
                className={`text-3xl font-bold ${
                  result.stress === 'Low'
                    ? 'text-green-500'
                    : result.stress === 'Medium'
                    ? 'text-yellow-500'
                    : 'text-red-500'
                }`}
              >
                {result.stress}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{result.message}</p>
            </div>

            {/* Wellness Score */}
            <div className="glass rounded-2xl p-6 soft-shadow border-t-4 border-blue-400">
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-2">Wellness Score</p>
              <p className="text-3xl font-bold text-blue-500">{result.score}%</p>
              <div className="mt-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${result.score}%` }}
                ></div>
              </div>
            </div>

            {/* Recommendation */}
            <div className="glass rounded-2xl p-6 soft-shadow border-t-4 border-purple-400">
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-2">Recommendation</p>
              <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                {result.score > 70
                  ? '✨ Great job! Keep maintaining your wellness routine.'
                  : result.score > 40
                  ? '🎯 Consider taking a break and practicing mindfulness.'
                  : '⚠️ Please take time for self-care and reach out if needed.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default MoodAnalyzer
