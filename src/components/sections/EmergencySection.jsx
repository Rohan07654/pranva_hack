import React from 'react'
import { AlertTriangle, Heart, Phone, MessageCircle } from 'lucide-react'

const EmergencySection = () => {
  return (
    <section id="emergency" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="glass rounded-3xl p-8 sm:p-12 soft-shadow border-l-4 border-rose-400 bg-gradient-to-br from-rose-50/50 to-pink-50/50 dark:from-rose-500/10 dark:to-pink-500/10">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0">
              <AlertTriangle className="w-8 h-8 text-rose-500" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                We're Here for You
              </h2>
              <p className="text-gray-700 dark:text-gray-200 text-lg leading-relaxed">
                If you're experiencing a mental health crisis or having thoughts of self-harm, please reach out to a mental health professional immediately. You are not alone, and help is available 24/7.
              </p>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/20 dark:border-white/10">
            <a
              href="tel:988"
              className="group glass rounded-xl p-4 text-center hover:scale-105 transition"
            >
              <div className="p-3 rounded-lg bg-gradient-to-br from-rose-400 to-red-500 text-white w-fit mx-auto mb-3">
                <Phone className="w-6 h-6" />
              </div>
              <p className="font-bold text-lg text-gray-900 dark:text-white">988</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Suicide Hotline</p>
            </a>

            <a
              href="tel:1-800-950-NAMI"
              className="group glass rounded-xl p-4 text-center hover:scale-105 transition"
            >
              <div className="p-3 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-500 text-white w-fit mx-auto mb-3">
                <Phone className="w-6 h-6" />
              </div>
              <p className="font-bold text-lg text-gray-900 dark:text-white">1-800-950</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">NAMI Helpline</p>
            </a>

            <a
              href="sms:741741"
              className="group glass rounded-xl p-4 text-center hover:scale-105 transition"
            >
              <div className="p-3 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 text-white w-fit mx-auto mb-3">
                <MessageCircle className="w-6 h-6" />
              </div>
              <p className="font-bold text-lg text-gray-900 dark:text-white">Crisis Text</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Text HOME to 741741</p>
            </a>

            <a
              href="tel:911"
              className="group glass rounded-xl p-4 text-center hover:scale-105 transition"
            >
              <div className="p-3 rounded-lg bg-gradient-to-br from-red-400 to-rose-500 text-white w-fit mx-auto mb-3">
                <Heart className="w-6 h-6" />
              </div>
              <p className="font-bold text-lg text-gray-900 dark:text-white">911</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Emergency Service</p>
            </a>
          </div>

          {/* Message */}
          <div className="mt-8 p-6 bg-white/50 dark:bg-white/10 rounded-xl border border-white/20 dark:border-white/10">
            <p className="text-center text-gray-700 dark:text-gray-200 font-medium">
              ❤️ Remember: Your mental health matters. Seeking help is a sign of strength, not weakness. You deserve care and support.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EmergencySection
