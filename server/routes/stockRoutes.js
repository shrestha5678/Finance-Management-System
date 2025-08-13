const express = require('express');
const router = express.Router();
const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

// Get stock data by symbol
router.get('/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    
    // For demo purposes, we'll use Alpha Vantage API
    // In production, you should use a proper stock API with your API key
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}.BSE&apikey=${process.env.STOCK_API_KEY || 'demo'}`
    );
    
    if (response.data['Global Quote'] && Object.keys(response.data['Global Quote']).length > 0) {
      const quote = response.data['Global Quote'];
      const stockData = {
        symbol: symbol,
        name: `${symbol} Stock`,
        exchange: 'BSE',
        price: parseFloat(quote['05. price']),
        change: parseFloat(quote['09. change']),
        changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
        previousClose: parseFloat(quote['08. previous close']),
        open: parseFloat(quote['02. open']),
        high: parseFloat(quote['03. high']),
        low: parseFloat(quote['04. low']),
        volume: parseInt(quote['06. volume']),
        marketCap: Math.floor(Math.random() * 1000000000000),
        pe: (Math.random() * 30 + 10).toFixed(2),
        dividendYield: (Math.random() * 5).toFixed(2),
        yearHigh: parseFloat(quote['03. high']) * 1.2,
        yearLow: parseFloat(quote['04. low']) * 0.8
      };
      res.json({ stock: stockData });
    } else {
      // Fallback with mock data if API limit is reached or symbol not found
      const mockData = {
        stock: {
          symbol: symbol,
          name: `${symbol.toUpperCase()} Corporation`,
          exchange: 'BSE',
          price: Math.floor(Math.random() * 5000) + 100,
          change: (Math.random() * 10 - 5).toFixed(2),
          changePercent: (Math.random() * 5 - 2.5).toFixed(2),
          previousClose: Math.floor(Math.random() * 5000) + 100,
          open: Math.floor(Math.random() * 5000) + 100,
          high: Math.floor(Math.random() * 5000) + 100,
          low: Math.floor(Math.random() * 5000) + 100,
          volume: Math.floor(Math.random() * 1000000),
          marketCap: Math.floor(Math.random() * 1000000000000),
          pe: (Math.random() * 30 + 10).toFixed(2),
          dividendYield: (Math.random() * 5).toFixed(2),
          yearHigh: Math.floor(Math.random() * 5000) + 100,
          yearLow: Math.floor(Math.random() * 5000) + 100
        }
      };
      res.json(mockData);
    }
  } catch (error) {
    console.error('Error fetching stock data:', error);
    res.status(500).json({ message: 'Error fetching stock data', error: error.message });
  }
});

// Search stocks by name or symbol
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    
    // For demo purposes, we'll use Alpha Vantage API
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${query}&apikey=${process.env.STOCK_API_KEY || 'demo'}`
    );
    
    if (response.data.bestMatches) {
      // Filter for Indian stocks (BSE/NSE)
      const indianStocks = response.data.bestMatches.filter(stock => 
        stock['4. region'] === 'India' || 
        stock['1. symbol'].endsWith('.BSE') || 
        stock['1. symbol'].endsWith('.NSE')
      );
      res.json(indianStocks);
    } else {
      // Fallback with mock data
      const mockStocks = [
        { '1. symbol': 'RELIANCE.BSE', '2. name': 'Reliance Industries Limited', '4. region': 'India' },
        { '1. symbol': 'TCS.BSE', '2. name': 'Tata Consultancy Services Limited', '4. region': 'India' },
        { '1. symbol': 'INFY.BSE', '2. name': 'Infosys Limited', '4. region': 'India' },
        { '1. symbol': 'HDFCBANK.BSE', '2. name': 'HDFC Bank Limited', '4. region': 'India' },
        { '1. symbol': 'ICICIBANK.BSE', '2. name': 'ICICI Bank Limited', '4. region': 'India' }
      ];
      res.json(mockStocks);
    }
  } catch (error) {
    console.error('Error searching stocks:', error);
    res.status(500).json({ message: 'Error searching stocks', error: error.message });
  }
});

module.exports = router;