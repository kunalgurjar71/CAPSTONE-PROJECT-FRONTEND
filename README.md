# MandiLens — Smart Agricultural Market Analytics Platform

> **Disclaimer**: This is a capstone project created strictly for academic purposes. It uses the free [data.gov.in](https://data.gov.in) API for daily mandi prices.

## 🎯 Problem Statement
Farmers in India often suffer financial losses because they lack visibility into real-time wholesale market (mandi) prices across different states and districts. Without this knowledge, they cannot make informed decisions on where and when to sell their crops to get the best margins.

**MandiLens** solves this by providing a unified intelligence dashboard that aggregates official Government of India daily mandi price data. It helps farmers identify price spreads (margin gaps), compare markets, and find the optimal historical selling window.

## ✨ Core & Advanced Features
MandiLens implements **11 advanced features** (exceeding the required 5):

1. **Price Spread Analyzer (Unique)**: Visualizes the gap between minimum, modal, and maximum prices to help spot middleman margin inflation.
2. **Best Sell Window (Unique)**: Analyzes historical modal prices to predict the most profitable day/period to sell a specific commodity.
3. **Real-time Data Integration**: Directly fetches daily data from the `api.data.gov.in` AGMARKNET dataset.
4. **Debounced Search**: Optimized global search with custom `useDebounce` hook to minimize API calls.
5. **Role-Based Authentication**: Mock localStorage authentication with distinct `Farmer` and `Admin` roles.
6. **Dynamic Dashboard Charts**: Built with `Recharts` for interactive trend lines, comparison bars, and heatmaps.
7. **Watchlist CRUD**: Save favorite crops/markets with personal notes (persisted locally).
8. **Automated Price Alerts**: Set custom threshold alerts (e.g., "Notify me when Onion in Punjab goes above ₹2500").
9. **Dark Mode**: System-aware and manual toggle theme switcher.
10. **Smart Pagination**: Client-side virtualization and pagination for handling large datasets smoothly.
11. **React Error Boundaries**: Graceful fallback UI for unexpected errors.

## 🛠 Tech Stack
* **Frontend**: React 18, Vite
* **State Management**: Redux Toolkit (5 integrated slices: market, auth, watchlist, alerts, theme)
* **Routing**: React Router v6
* **Styling**: Tailwind CSS v3 (Glassmorphism design system)
* **API Integration**: Axios (with custom interceptors)
* **Charts**: Recharts
* **Icons**: React Icons (HeroIcons v2)

## 📁 Project Structure Highlights
* `src/features/` - Redux Toolkit slices (auth, market, theme, etc.)
* `src/utils/priceAnalytics.js` - Core logic for Spread Analyzer and Best Sell Window.
* `src/components/dashboard/` - Specialized widgets for the main dashboard.
* `src/services/api.js` - Centralized Axios configuration for the government API.

## 🚀 Setup & Deployment
1. Clone the repository
2. Run `npm install`
3. The `.env` file containing the demo data.gov.in API key is already included for convenience.
4. Run `npm run dev` to start the local development server.
5. **Deployment**: This project includes a `vercel.json` rewrite configuration and is ready to be deployed instantly via Vercel or Netlify by simply connecting the GitHub repository.

## 💡 Future ML Extension
* **Price Prediction Model**: Integration with a Python/Flask microservice running an LSTM or ARIMA time-series forecasting model to predict prices 7 days into the future based on the historical modal prices collected.

Live Demo: https://capstone-project-frontend-two.vercel.app/
