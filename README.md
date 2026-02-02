# Crypto Dashboard - React Project

A modern cryptocurrency trading dashboard built with React, featuring real-time trading charts, order books, and portfolio management.

## 🌐 Live Demo

**View Live Site:** [https://sahilchaubey31.github.io/crypto-dashboard](https://sahilchaubey31.github.io/crypto-dashboard)

## 📸 Preview

![Crypto Dashboard](website-image.png)

---

## 💡 App Idea

A professional cryptocurrency trading dashboard that mimics real trading platforms like Binance or Coinbase. Built entirely with React and static data, this project showcases modern UI design, interactive charts, and responsive layouts without requiring a backend.

## 🛠️ Tools Used

- **React 18.2.0** - UI library
- **Recharts 2.10.0** - Chart visualization
- **CSS3** - Styling (Flexbox & Grid)
- **GitHub Pages** - Hosting
- **gh-pages** - Deployment tool

## 🤖 How Prompts Helped

- **Idea Prompt**: Defined project concept from image reference
- **Schema Prompt**: Structured project folders and data models
- **UI Prompt**: Specified exact colors, spacing, and design elements
- **Logic Prompt**: Outlined component behavior and data flow
- **Debugging Prompt**: Documented issues and solutions
- **Refinement Prompt**: Tracked iterations and improvements

Prompts enabled rapid development by providing clear specifications at each stage.

## ✅ What Worked Well

- **Component-based architecture** - Easy to maintain and scale
- **Static data approach** - No backend complexity, fast deployment
- **Recharts integration** - Smooth chart rendering with minimal code
- **GitHub Pages deployment** - Free hosting with simple `npm run deploy`
- **Clear documentation** - Multiple guides for different use cases
- **Responsive design** - Works on desktop, tablet, and mobile

## ❌ What Didn't Work / Limitations

- **No real-time data** - Uses static data only, no live price updates
- **No user interactions** - Buttons and forms are visual only, no actual functionality
- **No authentication** - No user login or personalized data
- **Limited mobile optimization** - Sidebar doesn't collapse, basic responsive layout
- **No error handling** - No error boundaries or loading states
- **Accessibility gaps** - Missing ARIA labels and keyboard navigation
- **No state management** - All data is static, no dynamic updates

## 🔮 Future Enhancements

- Integrate real crypto API (CoinGecko, Binance)
- Add user authentication with Firebase
- Implement actual trading logic
- Add state management (Redux/Context)
- Improve mobile responsiveness
- Add accessibility features
- Implement form validation

---

## 🚀 How to Use This Project

### Option 1: View Live Demo (No Setup Required)
Simply visit: **https://sahilchaubey31.github.io/crypto-dashboard**

### Option 2: Clone and Run Locally

**Step 1: Clone the Repository**
```bash
git clone https://github.com/sahilchaubey31/crypto-dashboard.git
cd crypto-dashboard
```

**Step 2: Install Dependencies**
```bash
npm install
```

**Step 3: Run Development Server**
```bash
npm start
```

**Step 4: Open in Browser**
```
http://localhost:3000
```

### Option 3: Fork and Deploy Your Own Version

**Step 1: Fork the Repository**
- Go to: https://github.com/sahilchaubey31/crypto-dashboard
- Click **Fork** button (top right)
- This creates a copy in your GitHub account

**Step 2: Clone Your Fork**
```bash
git clone https://github.com/YOUR_USERNAME/crypto-dashboard.git
cd crypto-dashboard
```

**Step 3: Install Dependencies**
```bash
npm install
```

**Step 4: Update package.json**
Change the homepage to your GitHub username:
```json
"homepage": "https://YOUR_USERNAME.github.io/crypto-dashboard"
```

**Step 5: Deploy to GitHub Pages**
```bash
npm run deploy
```

**Step 6: Enable GitHub Pages**
- Go to your repo Settings → Pages
- Source: Select `gh-pages` branch
- Save
- Your site will be live at: `https://YOUR_USERNAME.github.io/crypto-dashboard`

---

```
final-project/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.js
│   │   ├── Header.js
│   │   ├── HeroSection.js
│   │   ├── StatsCard.js
│   │   ├── TradingChart.js
│   │   ├── OrderBook.js
│   │   └── RightPanel.js
│   ├── data/
│   │   └── cryptoData.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Sidebar.css
│   │   ├── Header.css
│   │   ├── HeroSection.css
│   │   ├── StatsCard.css
│   │   ├── TradingChart.css
│   │   ├── OrderBook.css
│   │   └── RightPanel.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Features

- 📊 Interactive trading charts with Recharts
- 💰 Real-time cryptocurrency statistics
- 📈 Order book display
- 🎨 Modern UI with gradient designs
- 📱 Responsive layout
- 🌙 Dark sidebar navigation

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Technologies Used

- React 18
- Recharts (for charts)
- CSS3 (with Flexbox & Grid)
- Static data (no backend required)

## Components

- **Sidebar**: Navigation menu with icons
- **Header**: Search bar and user profile
- **HeroSection**: Call-to-action banner
- **StatsCard**: Displays crypto statistics with mini charts
- **TradingChart**: Interactive price chart
- **OrderBook**: Buy/sell orders display
- **RightPanel**: Trading interface

## Customization

Edit `src/data/cryptoData.js` to modify:
- Cryptocurrency statistics
- Trading chart data
- Order book entries

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.
