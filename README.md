# MindEase - AI Stress Management Dashboard

A visually stunning, modern, and premium web application built with React and Tailwind CSS for stress management and mental wellness.

## ✨ Features

### 🎨 Design System
- **Modern UI**: Glassmorphism, gradient backgrounds, and soft shadows
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Dark Mode**: Built-in dark mode toggle with smooth transitions
- **HD Visuals**: High-quality illustrations and gradient effects
- **Smooth Animations**: Page transitions, hover effects, and micro-interactions

### 📱 Sections Included

1. **Hero Section**
   - Compelling headline: "Take Control of Your Stress with AI"
   - HD illustration with gradient effects
   - Call-to-action buttons
   - Social proof statistics

2. **Wellness Dashboard**
   - Stress level tracking with visual indicators
   - Current mood selector with emoji icons
   - Mental health score display
   - Activity streak counter
   - Personalized suggestions
   - Recent activity timeline

3. **AI Mood Analyzer**
   - Centered input for mood description
   - AI-powered analysis with loading animation
   - Color-coded stress level results
   - Wellness score with progress bar
   - Personalized recommendations

4. **Chatbot UI**
   - Real-time chat interface
   - AI assistant responses
   - Message timestamps
   - Typing indicators
   - Smooth message animations

5. **Stress Management Tools**
   - Breathing Exercise (Blue gradient)
   - Meditation (Purple gradient)
   - Quick Reset (Green gradient)
   - Motivation Boost (Pink gradient)
   - HD background images for each tool
   - Duration indicators

6. **Mood Tracking**
   - Line chart showing mood & stress trends
   - Bar chart for activity performance
   - Interactive charts with hover effects
   - Historical statistics
   - Progress metrics

7. **Emergency Support Section**
   - Crisis resources
   - Emergency contact buttons (988, 1-800-950-NAMI, etc.)
   - Supportive message
   - Accessible phone/SMS links

8. **Navigation & Sidebar**
   - Glassmorphic navbar with dark mode toggle
   - Responsive sidebar menu
   - Quick navigation links
   - Mobile-friendly hamburger menu

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone or navigate to the project directory
cd mindease-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:3000`

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - High-quality icon library
- **Recharts** - React charting library
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser prefix support

## 📦 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation bar
│   ├── Sidebar.jsx         # Side navigation menu
│   ├── Footer.jsx          # Footer component
│   └── sections/
│       ├── HeroSection.jsx         # Landing hero section
│       ├── Dashboard.jsx           # Main dashboard
│       ├── MoodAnalyzer.jsx        # AI mood analysis
│       ├── ChatbotUI.jsx           # Chat interface
│       ├── StressTools.jsx         # Wellness tools
│       ├── MoodTracking.jsx        # Analytics charts
│       └── EmergencySection.jsx    # Crisis support
├── styles/
│   └── index.css           # Global styles and animations
├── App.jsx                 # Main app component
└── main.jsx               # React entry point
```

## 🎨 Color Palette

- **Primary**: Indigo/Blue (#6366F1)
- **Secondary**: Teal/Green (#14B8A6)
- **Accent**: Purple/Pink (#EC4899)
- **Light Background**: White to soft blue gradient
- **Dark Background**: Dark slate to indigo gradient

## 🌙 Dark Mode

The application includes a built-in dark mode toggle:
- Click the moon/sun icon in the navbar to switch themes
- Automatic smooth transitions between modes
- Persists across page reloads (can be enhanced with localStorage)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (lg, xl)

All components are fully responsive and tested across breakpoints.

## 🎭 Animations & Micro-interactions

- **Fade In**: Smooth element entry animations
- **Slide Up**: Elements sliding up on page load
- **Bounce In**: Card entrance animations with stagger delay
- **Float**: Continuous gentle floating effect
- **Hover Effects**: Scale and shadow transitions on interactive elements
- **Pulse Glow**: Glowing pulse animation on interactive elements
- **Loading State**: Animated spinner during AI analysis

## 🔧 Customization

### Modify Colors
Edit the color values in `tailwind.config.js`:

```javascript
colors: {
  primary: '#6366F1',      // Change primary color
  secondary: '#14B8A6',    // Change secondary color
  accent: '#EC4899',       // Change accent color
}
```

### Adjust Typography
Fonts are configured in `tailwind.config.js`:

```javascript
fontFamily: {
  poppins: ['Poppins', 'sans-serif'],
  inter: ['Inter', 'sans-serif'],
  satoshi: ['Satoshi', 'sans-serif'],
}
```

### Add More Animations
Custom animations are in `src/styles/index.css` and can be extended in the Tailwind config.

## 🌍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available for educational and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 💡 Future Enhancements

Potential features to add:
- User authentication and profiles
- Data persistence with backend
- Push notifications
- Mobile app version
- Voice-guided sessions
- Social sharing features
- Advanced analytics
- Integration with wearable devices

## 📞 Support

For questions or issues:
- Check the FAQ section
- Visit our help center
- Contact us through the website

---

**Made with ❤️ for mental wellness**

## 🚀 Performance Tips

1. **Lazy Loading**: Images are loaded on demand from Unsplash
2. **Code Splitting**: React components are split for optimal loading
3. **Tailwind Optimization**: Only used CSS classes are included in production
4. **Chart Optimization**: Recharts components are rendered efficiently

## 🔐 Privacy & Security

- No user data is stored without consent
- HTTPS recommended for production
- GDPR compliant (update privacy policy for production)
- Emergency resources are real and verified

---

Start your wellness journey with MindEase today! 🌟
