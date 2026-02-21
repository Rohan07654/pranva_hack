import React from 'react'
import { Brain, Heart, Mail, Github, Twitter, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-t border-white/20 dark:border-white/10 py-16 px-4 sm:px-6 lg:px-8 bg-white/30 dark:bg-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="gradient-text text-xl font-bold">MindEase</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Your AI-powered companion for mental wellness and stress management.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><a href="#features" className="hover:text-primary transition">Features</a></li>
              <li><a href="#pricing" className="hover:text-primary transition">Pricing</a></li>
              <li><a href="#download" className="hover:text-primary transition">Download</a></li>
              <li><a href="#updates" className="hover:text-primary transition">Updates</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><a href="#about" className="hover:text-primary transition">About Us</a></li>
              <li><a href="#blog" className="hover:text-primary transition">Blog</a></li>
              <li><a href="#careers" className="hover:text-primary transition">Careers</a></li>
              <li><a href="#contact" className="hover:text-primary transition">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><a href="#help" className="hover:text-primary transition">Help Center</a></li>
              <li><a href="#privacy" className="hover:text-primary transition">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-primary transition">Terms of Service</a></li>
              <li><a href="#faq" className="hover:text-primary transition">FAQ</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 dark:border-white/10 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left text-gray-600 dark:text-gray-300 text-sm">
            <p>© 2024 MindEase. All rights reserved.</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Made with <Heart className="w-4 h-4 inline text-rose-500" /> for your mental wellness
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="#twitter"
              className="p-2 rounded-lg bg-white/20 dark:bg-white/10 hover:bg-white/40 dark:hover:bg-white/20 transition"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#github"
              className="p-2 rounded-lg bg-white/20 dark:bg-white/10 hover:bg-white/40 dark:hover:bg-white/20 transition"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#linkedin"
              className="p-2 rounded-lg bg-white/20 dark:bg-white/10 hover:bg-white/40 dark:hover:bg-white/20 transition"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#email"
              className="p-2 rounded-lg bg-white/20 dark:bg-white/10 hover:bg-white/40 dark:hover:bg-white/20 transition"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
