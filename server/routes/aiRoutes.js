const express = require('express');
const router = express.Router();
const { OpenAI } = require('openai');
const dotenv = require('dotenv');

dotenv.config();

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Get financial advice
router.post('/advice', async (req, res) => {
  try {
    const { query, financialData } = req.body;
    
    // Prepare context for the AI
    let context = 'You are a financial advisor helping a user with their finances. ';
    
    if (financialData) {
      context += `Here's their current financial situation: ${JSON.stringify(financialData)}. `;
    }
    
    context += 'Provide helpful, actionable advice based on their query.';
    
    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: context },
        { role: "user", content: query }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });
    
    res.json({
      advice: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error('Error getting AI advice:', error);
    
    // Fallback response if OpenAI API fails
    if (error.message.includes('API key')) {
      return res.status(500).json({ 
        message: 'OpenAI API key error. Please set a valid API key in the .env file.',
        fallbackAdvice: 'To get personalized financial advice, please set up your OpenAI API key.'
      });
    }
    
    res.status(500).json({ 
      message: 'Error getting AI advice', 
      error: error.message,
      fallbackAdvice: 'I recommend diversifying your investments, maintaining an emergency fund, and keeping your expenses below your income.'
    });
  }
});

// Get stock analysis
router.post('/stock-analysis', async (req, res) => {
  try {
    const { symbol, stockData } = req.body;
    
    // Check if OpenAI API key is set to a real value
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      // Return mock analysis if no API key is set
      const mockAnalyses = {
        'RELIANCE': 'Reliance Industries has shown strong performance in the petrochemical and retail sectors. The company has been expanding its digital services through Jio, which presents significant growth opportunities. Consider this stock for long-term investment with moderate risk.',
        'TCS': 'Tata Consultancy Services continues to be a leader in the IT services sector. With a strong global client base and consistent dividend payouts, TCS represents a stable investment for those seeking exposure to India\'s technology sector.',
        'INFY': 'Infosys has demonstrated solid growth in digital services and cloud solutions. The company has a strong balance sheet and has been increasing its dividend payouts. Consider this stock for a balanced portfolio with focus on technology.',
        'HDFCBANK': 'HDFC Bank has maintained excellent asset quality and shown consistent growth. As one of India\'s largest private banks, it is well-positioned to benefit from increasing financial inclusion and digital banking adoption.',
        'ICICIBANK': 'ICICI Bank has improved its asset quality significantly and expanded its retail banking operations. The bank\'s digital initiatives and growing market share make it an attractive investment in the financial sector.'
      };
      
      // Generate a generic analysis if the symbol is not in our mock data
      const analysis = mockAnalyses[symbol.toUpperCase()] || 
        `${symbol.toUpperCase()} appears to be operating in a competitive market environment. Based on general market trends, investors should consider the company's growth prospects, management quality, and sector outlook before investing. It's advisable to review recent financial statements and industry reports for a more informed decision.`;
      
      return res.json({ analysis });
    }
    
    // Prepare context for the AI if API key is available
    let context = 'You are a financial analyst specializing in Indian stocks. ';
    
    if (stockData) {
      context += `Here's the data for ${symbol}: ${JSON.stringify(stockData)}. `;
    } else {
      context += `The user is asking about ${symbol}. `;
    }
    
    context += 'Provide a brief analysis and recommendation based on the available information. If specific data is not available, provide general advice about investing in this sector in India.';
    
    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: context },
        { role: "user", content: `What's your analysis and recommendation for ${symbol}?` }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });
    
    res.json({
      analysis: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error('Error getting stock analysis:', error);
    
    // Fallback response if OpenAI API fails
    if (error.message.includes('API key')) {
      return res.status(200).json({ 
        analysis: `Based on general market analysis, ${req.body.symbol} has shown mixed performance recently. Consider evaluating the company's fundamentals, recent earnings reports, and industry trends before making an investment decision. Diversification remains key to managing risk in your portfolio.`
      });
    }
    
    res.status(500).json({ 
      message: 'Error getting stock analysis', 
      error: error.message,
      fallbackAnalysis: 'Always conduct thorough research before investing in any stock. Consider the company\'s fundamentals, industry trends, and your own risk tolerance.'
    });
  }
});

// Get budget recommendations
router.post('/budget-recommendations', async (req, res) => {
  try {
    const { income, expenses, goals } = req.body;
    
    // Prepare context for the AI
    let context = 'You are a financial planner helping a user with their budget. ';
    
    context += `The user has a monthly income of ₹${income} and monthly expenses of ₹${expenses}. `;
    
    if (goals) {
      context += `Their financial goals are: ${goals}. `;
    }
    
    context += 'Provide specific budget recommendations for their situation, including suggested expense categories and allocation percentages.';
    
    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: context },
        { role: "user", content: "What budget recommendations do you have for me?" }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });
    
    res.json({
      recommendations: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error('Error getting budget recommendations:', error);
    
    // Fallback response if OpenAI API fails
    if (error.message.includes('API key')) {
      return res.status(500).json({ 
        message: 'OpenAI API key error. Please set a valid API key in the .env file.',
        fallbackRecommendations: 'To get personalized budget recommendations, please set up your OpenAI API key.'
      });
    }
    
    res.status(500).json({ 
      message: 'Error getting budget recommendations', 
      error: error.message,
      fallbackRecommendations: 'A general budget guideline is 50/30/20: 50% for needs, 30% for wants, and 20% for savings and debt repayment.'
    });
  }
});

module.exports = router;