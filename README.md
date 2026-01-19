# Crypto Tracker

An open-access cryptocurrency tracker web application that displays live prices, charts, and supports searching different cryptocurrencies.

## Tech Stack

- **Frontend:** React (Vite), Chart.js
- **Backend:** Node.js, Express
- **API:** CoinGecko Public API

## Features

- **Live Prices:** Displays top cryptocurrencies with price and market cap.
- **Search:** Filter coins by name or symbol.
- **Details & Charts:** View detailed information and price charts (24h, 7d, 30d).
- **Auto-refresh:** Prices update automatically every 60 seconds on the home page.
- **No Authentication:** Open access for everyone.

## Project Structure

```
crypto-tracker/
 ├── server/           # Backend (Express)
 │   ├── routes/
 │   ├── services/
 │   └── server.js
 └── client/           # Frontend (React + Vite)
     ├── src/
     │   ├── components/
     │   ├── pages/
     │   └── api.js
```

## Setup & Run

### Prerequisites
- Node.js installed

### 1. Setup Backend
```bash
cd server
npm install
npm run dev
```
The backend server will run on `http://localhost:5000`.

### 2. Setup Frontend
Open a new terminal:
```bash
cd client
npm install
npm run dev
```
The frontend will run on `http://localhost:5173` (or the port shown in terminal).

### 3. Usage
Open your browser and navigate to the frontend URL. You can view the list of coins, search for them, and click on any coin to see more details and its price chart.
