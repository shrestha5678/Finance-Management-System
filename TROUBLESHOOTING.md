# Finance Manager - Troubleshooting Guide

This document provides solutions for common issues you might encounter while setting up, running, or using the Finance Manager application.

## Table of Contents

- [Installation Issues](#installation-issues)
- [Server Issues](#server-issues)
- [Client Issues](#client-issues)
- [API Integration Issues](#api-integration-issues)
- [Data Management Issues](#data-management-issues)
- [UI/UX Issues](#uiux-issues)
- [Performance Issues](#performance-issues)
- [Common Error Messages](#common-error-messages)

## Installation Issues

### Node.js Version Compatibility

**Issue**: Installation fails with errors related to Node.js version.

**Solution**:
1. Ensure you have Node.js v14.0.0 or higher installed
2. Check your Node.js version with `node -v`
3. If needed, install a compatible version using NVM (Node Version Manager):
   ```bash
   nvm install 14
   nvm use 14
   ```

### Package Installation Failures

**Issue**: `npm install` fails with dependency errors.

**Solution**:
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
2. Delete node_modules folder and package-lock.json:
   ```bash
   rm -rf node_modules
   rm package-lock.json
   ```
3. Retry installation:
   ```bash
   npm install
   ```
4. If specific packages fail, try installing them individually with exact versions.

## Server Issues

### Server Won't Start

**Issue**: The server fails to start with various errors.

**Solution**:

1. **Port Already in Use**:
   ```
Error: listen EADDRINUSE: address already in use :::5001
   ```
   - Find and kill the process using the port:
     ```bash
     # Find process
     lsof -i :5001
     # Kill process
     kill -9 <PID>
     ```
   - Or change the port in the `.env` file

2. **Missing Environment Variables**:
   ```
Error: STOCK_API_KEY is not defined
   ```
   - Create or update the `.env` file in the server directory with required variables

3. **Module Not Found Errors**:
   ```
Error: Cannot find module 'express'
   ```
   - Ensure all dependencies are installed: `npm install`
   - Check for typos in import statements

### API Endpoints Not Responding

**Issue**: Server is running but API endpoints return 404 or don't respond.

**Solution**:
1. Check the server console for error messages
2. Verify the route path is correct
3. Ensure the server is running on the expected port
4. Check for middleware issues that might be blocking requests

```javascript
// Debugging middleware to log requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

## Client Issues

### Development Server Won't Start

**Issue**: The React development server fails to start.

**Solution**:
1. Check for errors in terminal output
2. Verify that port 5173 is not in use
3. Check for syntax errors in React components
4. Try clearing the Vite cache:
   ```bash
   rm -rf node_modules/.vite
   ```

### White Screen / App Not Rendering

**Issue**: The application loads but shows a blank screen.

**Solution**:
1. Check browser console for JavaScript errors
2. Look for React rendering errors
3. Verify that the root component is properly mounted
4. Check for CSS issues that might be hiding content

### Routing Issues

**Issue**: Navigation links don't work or show 404 errors.

**Solution**:
1. Check that React Router is properly configured
2. Verify route paths in the `App.jsx` file
3. Ensure that the `BrowserRouter` component wraps the application
4. Check for typos in route paths

## API Integration Issues

### External API Connection Failures

**Issue**: Unable to fetch data from external APIs (Alpha Vantage, OpenAI).

**Solution**:
1. Verify API keys are correctly set in the `.env` file
2. Check for API rate limiting issues
3. Verify the API endpoint URLs are correct
4. Implement better error handling and fallbacks:

```javascript
async function getStockData(symbol) {
  try {
    const response = await axios.get(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${process.env.STOCK_API_KEY}`);
    
    // Check if API returned an error message
    if (response.data && response.data['Error Message']) {
      console.error(`API Error: ${response.data['Error Message']}`);
      return getMockStockData(symbol); // Fallback to mock data
    }
    
    // Check if we hit API limits
    if (response.data && response.data.Note && response.data.Note.includes('API call frequency')) {
      console.warn('API rate limit reached');
      return getMockStockData(symbol); // Fallback to mock data
    }
    
    return response.data;
  } catch (error) {
    console.error('Stock API error:', error.message);
    return getMockStockData(symbol); // Fallback to mock data
  }
}
```

### CORS Issues

**Issue**: API requests fail with CORS errors.

**Solution**:
1. Ensure the server has proper CORS configuration:

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://yourproductiondomain.com' 
    : 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
```

2. If using a proxy in development, configure it correctly in `vite.config.js`:

```javascript
export default defineConfig({
  // ...
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
});
```

## Data Management Issues

### Data Not Persisting

**Issue**: Financial data is lost after server restart.

**Solution**:
1. This is expected behavior with the current in-memory storage
2. For persistence, implement a database solution:
   - MongoDB for document storage
   - PostgreSQL for relational data
   - Or use localStorage/IndexedDB for client-side persistence

### Calculation Errors

**Issue**: Financial calculations (tax, EMI, etc.) return incorrect results.

**Solution**:
1. Verify the calculation formulas in the code
2. Check for floating-point precision issues
3. Ensure input validation is working correctly
4. Add more test cases to verify calculations

## UI/UX Issues

### Responsive Design Issues

**Issue**: UI elements don't display correctly on mobile or different screen sizes.

**Solution**:
1. Use browser developer tools to test different screen sizes
2. Check for missing media queries in CSS
3. Ensure flexbox or grid layouts are properly configured
4. Add responsive design fixes:

```css
@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-card {
    margin-bottom: 1rem;
  }
  
  .chart-container {
    height: 200px;
  }
}
```

### Chart Rendering Issues

**Issue**: Charts don't render correctly or show no data.

**Solution**:
1. Check if chart data is properly formatted
2. Verify that the chart container has a defined height
3. Check for JavaScript errors in the console
4. Ensure Chart.js is properly initialized

### Form Submission Issues

**Issue**: Forms don't submit or data doesn't update after submission.

**Solution**:
1. Check form validation logic
2. Verify that event handlers are properly attached
3. Check network requests during form submission
4. Ensure state is being updated after successful submission

## Performance Issues

### Slow Initial Load

**Issue**: Application takes too long to load initially.

**Solution**:
1. Implement code splitting with React.lazy and Suspense
2. Optimize bundle size with tree shaking and dynamic imports
3. Implement performance monitoring

```javascript
// Code splitting example
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Stocks = React.lazy(() => import('./pages/Stocks'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stocks" element={<Stocks />} />
          {/* Other routes */}
        </Routes>
      </Suspense>
    </Router>
  );
}
```

### Slow API Responses

**Issue**: API requests take too long to complete.

**Solution**:
1. Implement caching for API responses
2. Optimize database queries (if using a database)
3. Use pagination for large data sets
4. Implement request debouncing for search inputs

```javascript
// Debounce example for search input
import { useState, useEffect } from 'react';
import { debounce } from 'lodash';

function StockSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  
  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (searchTerm) => {
      if (searchTerm.length < 2) return;
      try {
        const response = await axios.get(`/api/stocks/search/${searchTerm}`);
        setResults(response.data);
      } catch (error) {
        console.error('Search error:', error);
      }
    }, 500),
    []
  );
  
  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);
  
  return (
    <div>
      <input 
        type="text" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        placeholder="Search stocks..."
      />
      {/* Display results */}
    </div>
  );
}
```

## Common Error Messages

### "Cannot read properties of undefined"

**Issue**: JavaScript error when trying to access properties of undefined objects.

**Solution**:
1. Use optional chaining to safely access nested properties:

```javascript
// Instead of this (prone to errors)
const price = data.stock.price;

// Use this (safe access with optional chaining)
const price = data?.stock?.price;
```

2. Add proper null checks before accessing properties
3. Provide default values with the nullish coalescing operator:

```javascript
const price = data?.stock?.price ?? 0;
```

### "Network Error"

**Issue**: Axios or fetch requests fail with network errors.

**Solution**:
1. Check if the server is running
2. Verify API endpoint URLs
3. Check for CORS issues
4. Implement better error handling:

```javascript
async function fetchData() {
  try {
    const response = await axios.get('/api/finance');
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with an error status code
      console.error('Server error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network error - no response received');
    } else {
      // Error in setting up the request
      console.error('Request setup error:', error.message);
    }
    
    // Return fallback data or re-throw
    return { error: true, message: 'Failed to fetch data' };
  }
}
```

### "Invalid token specified"

**Issue**: Chart.js error when rendering charts.

**Solution**:
1. Ensure chart data is properly formatted
2. Check that the chart container exists in the DOM before rendering
3. Verify that chart options are correctly specified

## Additional Troubleshooting Resources

- Check the browser console (F12) for JavaScript errors
- Use the Network tab in browser developer tools to inspect API requests
- Review server logs for backend errors
- Use debugging tools like React DevTools for component inspection

If you encounter issues not covered in this guide, please report them by creating an issue in the project repository with detailed steps to reproduce the problem.