import React from 'react'
import { BarChart3, MessageCircle, Settings, LogOut, Home, Activity, TrendingUp, AlertCircle } from 'lucide-react'

const Sidebar = ({ isOpen }) => {
  const menuItems = [
    { icon: Home, label: 'Home', href: '#home' },
    { icon: Activity, label: 'Dashboard', href: '#dashboard' },
    { icon: BarChart3, label: 'Analytics', href: '#analytics' },
    { icon: TrendingUp, label: 'Progress', href: '#progress' },
    { icon: MessageCircle, label: 'Chat', href: '#chat' },
    { icon: AlertCircle, label: 'Emergency', href: '#emergency' },
    { icon: Settings, label: 'Settings', href: '#settings' },
  ]

  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] glass border-r border-white/20 dark:border-white/10 w-64 transition-all duration-300 ease-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } lg:translate-x-0 overflow-y-auto z-40`}
    >
      <div className="p-6 space-y-2">
        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Menu</h3>
        
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-secondary/20 dark:hover:from-primary/30 dark:hover:to-secondary/30 transition group"
          >
            <item.icon className="w-5 h-5 text-primary group-hover:text-secondary transition" />
            <span className="font-medium">{item.label}</span>
          </a>
        ))}

        {/* Profile Section */}
        <div className="mt-8 pt-6 border-t border-white/20 dark:border-white/10">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-secondary/20 dark:hover:from-primary/30 dark:hover:to-secondary/30 transition">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
