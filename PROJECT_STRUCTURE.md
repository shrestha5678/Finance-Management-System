# Finance Manager - Project Structure

This document provides a detailed overview of the Finance Manager project structure, explaining the organization of directories and files, their purposes, and relationships.

## Root Directory

The root directory contains configuration files, documentation, and the main application directories.

```
Finance_Manager/
├── client/               # Frontend React application
├── server/               # Backend Express API
├── .gitignore            # Git ignore file
├── README.md             # Project overview and main documentation
├── ARCHITECTURE.md       # Architecture documentation
├── API_DOCUMENTATION.md  # API endpoints documentation
├── USER_GUIDE.md         # User guide for the application
├── CONTRIBUTING.md       # Guidelines for contributors
├── DEPLOYMENT.md         # Deployment instructions
├── TESTING.md            # Testing strategy and examples
├── SECURITY.md           # Security considerations
├── CHANGELOG.md          # Version history and changes
├── CODE_OF_CONDUCT.md    # Community code of conduct
├── LICENSE               # License information
├── TROUBLESHOOTING.md    # Common issues and solutions
├── VERSION.md            # Version information
├── GLOSSARY.md           # Definitions of terms used
└── PROJECT_STRUCTURE.md  # This file
```

## Client Directory

The `client/` directory contains the React frontend application.

```
client/
├── node_modules/         # Node.js dependencies (generated)
├── public/               # Static assets
│   ├── favicon.ico       # Website favicon
│   ├── index.html        # HTML template
│   └── assets/           # Static assets like images
├── src/                  # Source code
│   ├── components/       # React components
│   │   ├── layout/       # Layout components
│   │   ├── dashboard/    # Dashboard components
│   │   ├── stocks/       # Stock-related components
│   │   ├── calculators/  # Calculator components
│   │   ├── ai/           # AI advisor components
│   │   └── shared/       # Shared/reusable components
│   ├── pages/            # Page components
│   │   ├── Dashboard.jsx # Dashboard page
│   │   ├── Stocks.jsx    # Stocks page
│   │   ├── Calculators.jsx # Calculators page
│   │   └── AIAdvisor.jsx # AI Advisor page
│   ├── services/         # API service functions
│   │   ├── financeService.js # Finance API calls
│   │   ├── stockService.js   # Stock API calls
│   │   ├── calculatorService.js # Calculator API calls
│   │   └── aiService.js      # AI API calls
│   ├── utils/            # Utility functions
│   │   ├── formatters.js # Data formatting utilities
│   │   ├── validators.js # Input validation utilities
│   │   └── helpers.js    # General helper functions
│   ├── styles/           # Global styles
│   │   ├── GlobalStyles.js # Global styled-components
│   │   ├── theme.js      # Theme variables
│   │   └── animations.js # CSS animations
│   ├── hooks/            # Custom React hooks
│   │   ├── useFinanceData.js # Hook for finance data
│   │   └── useStockData.js   # Hook for stock data
│   ├── context/          # React context providers
│   │   └── AppContext.jsx # Application context
│   ├── App.jsx           # Main App component
│   ├── main.jsx          # Entry point
│   └── vite-env.d.ts     # Vite TypeScript declarations
├── .eslintrc.cjs         # ESLint configuration
├── index.html            # Root HTML file
├── package.json          # NPM package configuration
├── package-lock.json     # NPM package lock
└── vite.config.js        # Vite configuration
```

### Client Components Structure

The components directory is organized by feature:

```
components/
├── layout/               # Layout components
│   ├── Navbar.jsx        # Top navigation bar
│   ├── Sidebar.jsx       # Side navigation menu
│   ├── Footer.jsx        # Page footer
│   └── Layout.jsx        # Main layout wrapper
├── dashboard/            # Dashboard components
│   ├── FinancialSummary.jsx # Summary of finances
│   ├── IncomeExpenseForm.jsx # Form for adding income/expenses
│   ├── BudgetTracker.jsx # Budget tracking component
│   ├── TransactionList.jsx # List of transactions
│   └── DashboardCharts.jsx # Charts for dashboard
├── stocks/               # Stock-related components
│   ├── StockSearch.jsx   # Stock search component
│   ├── StockDetails.jsx  # Detailed stock information
│   ├── StockChart.jsx    # Stock price chart
│   └── StockAnalysis.jsx # AI-powered stock analysis
├── calculators/          # Calculator components
│   ├── TaxCalculator.jsx # Tax calculation form
│   ├── EMICalculator.jsx # EMI calculation form
│   ├── SIPCalculator.jsx # SIP calculation form
│   └── LumpsumCalculator.jsx # Lumpsum calculation form
├── ai/                   # AI advisor components
│   ├── ChatInterface.jsx # Chat interface for AI
│   ├── AdviceDisplay.jsx # Display for AI advice
│   └── QueryForm.jsx     # Form for querying AI
└── shared/               # Shared/reusable components
    ├── Button.jsx        # Reusable button component
    ├── Card.jsx          # Card container component
    ├── Input.jsx         # Input field component
    ├── Modal.jsx         # Modal dialog component
    ├── Loader.jsx        # Loading indicator
    ├── ErrorBoundary.jsx # Error boundary component
    └── Toast.jsx         # Toast notification component
```

## Server Directory

The `server/` directory contains the Express backend application.

```
server/
├── node_modules/         # Node.js dependencies (generated)
├── src/                  # Source code
│   ├── routes/           # API route definitions
│   │   ├── finance.js    # Finance-related routes
│   │   ├── stocks.js     # Stock-related routes
│   │   ├── calculators.js # Calculator routes
│   │   └── ai.js         # AI advisor routes
│   ├── controllers/      # Route controllers
│   │   ├── financeController.js # Finance controllers
│   │   ├── stockController.js   # Stock controllers
│   │   ├── calculatorController.js # Calculator controllers
│   │   └── aiController.js      # AI controllers
│   ├── services/         # Business logic services
│   │   ├── financeService.js    # Finance services
│   │   ├── stockService.js      # Stock services
│   │   ├── calculatorService.js # Calculator services
│   │   └── aiService.js         # AI services
│   ├── models/           # Data models
│   │   ├── financeModel.js      # Finance data model
│   │   └── userModel.js         # User data model (future)
│   ├── middleware/       # Express middleware
│   │   ├── errorHandler.js      # Error handling middleware
│   │   ├── requestLogger.js     # Request logging middleware
│   │   └── rateLimiter.js       # Rate limiting middleware
│   ├── utils/            # Utility functions
│   │   ├── apiHelpers.js        # API helper functions
│   │   ├── calculationHelpers.js # Calculation utilities
│   │   └── validators.js        # Input validation
│   ├── config/           # Configuration files
│   │   └── index.js             # Configuration exports
│   └── app.js            # Express application setup
├── .env                  # Environment variables (not in repo)
├── .env.example          # Example environment variables
├── index.js              # Server entry point
├── package.json          # NPM package configuration
└── package-lock.json     # NPM package lock
```

### Server API Routes Structure

The API routes are organized by feature:

```
routes/
├── finance.js            # Finance-related routes
│   ├── GET /api/finance             # Get all finance data
│   ├── POST /api/finance/income     # Add income
│   ├── POST /api/finance/expenses   # Add expense
│   ├── POST /api/finance/budget     # Set budget
│   ├── GET /api/finance/summary     # Get financial summary
│   └── POST /api/finance/reset      # Reset finance data
├── stocks.js             # Stock-related routes
│   ├── GET /api/stocks/:symbol      # Get stock data by symbol
│   └── GET /api/stocks/search/:query # Search for stocks
├── calculators.js        # Calculator routes
│   ├── POST /api/calculators/tax    # Calculate tax
│   ├── POST /api/calculators/emi    # Calculate EMI
│   ├── POST /api/calculators/sip    # Calculate SIP returns
│   └── POST /api/calculators/lumpsum # Calculate lumpsum returns
└── ai.js                 # AI advisor routes
    ├── POST /api/ai/stock-analysis  # Get AI stock analysis
    └── POST /api/ai/budget-recommendations # Get budget recommendations
```

## Data Flow

The application follows a typical client-server architecture with the following data flow:

1. **Client-side Request**: User interacts with the React frontend, triggering an action.
2. **API Service Call**: The frontend calls the appropriate API service function.
3. **HTTP Request**: The service makes an HTTP request to the backend API.
4. **Server Route Handling**: The Express server routes the request to the appropriate controller.
5. **Controller Processing**: The controller processes the request, calling services as needed.
6. **Service Business Logic**: Services contain the business logic and data processing.
7. **External API Calls**: If needed, services call external APIs (Alpha Vantage, OpenAI).
8. **Response Generation**: The controller generates a response based on the service results.
9. **Client-side Processing**: The frontend processes the response and updates the UI.

## Key Files and Their Purposes

### Frontend (Client)

- **src/main.jsx**: Entry point for the React application.
- **src/App.jsx**: Main component that sets up routing and global providers.
- **src/context/AppContext.jsx**: Provides global state management for the application.
- **src/services/*.js**: API service functions for communicating with the backend.
- **src/components/layout/Layout.jsx**: Main layout wrapper for consistent UI structure.
- **src/styles/GlobalStyles.js**: Global styling using styled-components.

### Backend (Server)

- **index.js**: Entry point for the Express server.
- **src/app.js**: Express application setup with middleware and route registration.
- **src/routes/*.js**: API route definitions organized by feature.
- **src/controllers/*.js**: Request handlers for each route.
- **src/services/*.js**: Business logic and external API interactions.
- **src/middleware/errorHandler.js**: Global error handling middleware.

## Dependencies

### Frontend Dependencies

- **React**: UI library for building component-based interfaces
- **React Router**: Client-side routing
- **Styled Components**: CSS-in-JS styling solution
- **Axios**: HTTP client for API requests
- **Chart.js & React-Chartjs-2**: Charting library for data visualization
- **React Icons**: Icon library
- **Vite**: Build tool and development server

### Backend Dependencies

- **Express**: Web framework for Node.js
- **Axios**: HTTP client for external API requests
- **Cors**: Middleware for enabling CORS
- **Dotenv**: Environment variable management
- **Express-rate-limit**: Rate limiting middleware
- **Morgan**: HTTP request logger middleware

## Development Workflow

1. **Setup**: Clone the repository and install dependencies in both client and server directories.
2. **Configuration**: Set up environment variables using the .env.example as a template.
3. **Development**: Run both client and server in development mode.
4. **Testing**: Write and run tests for components and API endpoints.
5. **Building**: Build the client for production.
6. **Deployment**: Deploy the application following the instructions in DEPLOYMENT.md.

For more detailed information about specific aspects of the project, refer to the other documentation files listed in the root directory.