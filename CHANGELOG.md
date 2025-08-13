# Changelog

All notable changes to the Finance Manager project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Comprehensive documentation including:
  - README.md with project overview and setup instructions
  - ARCHITECTURE.md detailing technical architecture
  - API_DOCUMENTATION.md with API endpoint details
  - USER_GUIDE.md for end-user instructions
  - CONTRIBUTING.md for contributor guidelines
  - DEPLOYMENT.md for deployment instructions
  - TESTING.md for testing procedures
  - SECURITY.md for security guidelines
  - CHANGELOG.md for version history

### Fixed
- Footer overlap issue by changing position to fixed with appropriate z-index and adding padding to the app container

## [1.0.0] - 2023-06-15

### Added
- Initial release of Finance Manager application
- Dashboard with financial summary, income/expense management, and budget tracking
- Stock tracker with search functionality and detailed stock information
- Financial calculators including tax, EMI, SIP, and lumpsum calculators
- AI advisor for financial advice and recommendations
- Responsive design for desktop and mobile devices

### Dashboard Features
- Financial summary with total income, expenses, and balance
- Income management with add, edit, and delete functionality
- Expense tracking with categorization
- Budget management with progress tracking
- Expense visualization with charts
- Recent transactions list

### Stock Tracker Features
- Stock search by symbol or name
- Detailed stock information including price, change, and key metrics
- Historical price chart
- AI-powered stock analysis

### Financial Calculator Features
- Tax calculator with support for old and new Indian tax regimes
- EMI calculator with amortization schedule
- SIP calculator for investment planning
- Lumpsum calculator for one-time investments

### AI Advisor Features
- Chat interface for financial questions
- Personalized financial advice
- Budget recommendations
- Investment suggestions
- Suggested questions for quick advice

### Technical Implementation
- React frontend with styled-components
- Express backend API
- Integration with Alpha Vantage API for stock data
- Integration with OpenAI API for AI advisor
- Responsive design with mobile support

## Types of Changes
- `Added` for new features.
- `Changed` for changes in existing functionality.
- `Deprecated` for soon-to-be removed features.
- `Removed` for now removed features.
- `Fixed` for any bug fixes.
- `Security` in case of vulnerabilities.