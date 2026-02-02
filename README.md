# Crypto Dashboard - React Project

A modern cryptocurrency dashboard built with React, featuring real-time trading charts, order books, and portfolio management.

## Project Structure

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
