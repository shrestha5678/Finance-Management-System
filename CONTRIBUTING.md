# Contributing to Finance Manager

Thank you for your interest in contributing to Finance Manager! This document provides guidelines and instructions for contributing to this project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Environment Setup](#development-environment-setup)
- [Project Structure](#project-structure)
- [Coding Standards](#coding-standards)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)
- [Documentation](#documentation)
- [Issue Reporting](#issue-reporting)
- [Feature Requests](#feature-requests)

## Code of Conduct

This project adheres to a Code of Conduct that all contributors are expected to follow. By participating, you are expected to uphold this code.

In short:
- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- Git

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR-USERNAME/Finance_Manager.git
   cd Finance_Manager
   ```
3. Add the original repository as an upstream remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL-OWNER/Finance_Manager.git
   ```

## Development Environment Setup

### Setting Up the Backend

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the server directory with the following variables:
   ```
   PORT=5000
   ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key
   OPENAI_API_KEY=your_openai_api_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Setting Up the Frontend

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
Finance_Manager/
├── client/                 # Frontend React application
│   ├── public/             # Static files
│   ├── src/                # Source files
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── styles/         # CSS and styled-components
│   │   ├── utils/          # Utility functions
│   │   ├── App.jsx         # Main App component
│   │   └── main.jsx        # Entry point
│   ├── package.json        # Frontend dependencies
│   └── vite.config.js      # Vite configuration
├── server/                 # Backend Node.js/Express application
│   ├── routes/             # API routes
│   ├── server.js           # Server entry point
│   └── package.json        # Backend dependencies
├── .gitignore              # Git ignore file
├── README.md               # Project README
└── CONTRIBUTING.md         # This file
```

## Coding Standards

### General Guidelines

- Write clean, readable, and maintainable code
- Follow the existing code style and patterns
- Use meaningful variable and function names
- Keep functions small and focused on a single task
- Add comments for complex logic or non-obvious code

### JavaScript/React Guidelines

- Use ES6+ features when appropriate
- Use functional components with hooks for React components
- Use prop-types for component props validation
- Avoid using inline styles; prefer styled-components
- Use destructuring for props and state
- Use async/await for asynchronous operations

### CSS/Styling Guidelines

- Use styled-components for component styling
- Follow a consistent naming convention for styled components
- Use theme variables for colors, fonts, and spacing
- Ensure responsive design for all components

## Pull Request Process

1. Ensure your code follows the coding standards
2. Update documentation if necessary
3. Make sure all tests pass
4. Create a pull request with a clear title and description
5. Link any related issues in the pull request description

### Pull Request Template

```markdown
## Description

[Provide a brief description of the changes in this pull request]

## Related Issue

[Link to the related issue, if applicable]

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring
- [ ] Other (please describe)

## How Has This Been Tested?

[Describe the tests you ran to verify your changes]

## Checklist

- [ ] My code follows the coding standards of this project
- [ ] I have updated the documentation accordingly
- [ ] I have added tests to cover my changes
- [ ] All new and existing tests passed
```

## Testing

### Running Tests

Currently, the project does not have automated tests. We plan to add testing in the future. When contributing, please manually test your changes thoroughly.

### Manual Testing Guidelines

1. Test all affected functionality
2. Test on different screen sizes for responsive design
3. Test edge cases and error handling

## Documentation

Good documentation is crucial for the project. When contributing, please:

1. Update the README.md if necessary
2. Add JSDoc comments to functions and components
3. Update API documentation for any API changes
4. Add inline comments for complex logic

## Issue Reporting

### Bug Reports

When reporting a bug, please include:

1. A clear and descriptive title
2. Steps to reproduce the bug
3. Expected behavior
4. Actual behavior
5. Screenshots if applicable
6. Environment information (browser, OS, etc.)

### Issue Template

```markdown
## Bug Description

[A clear and concise description of the bug]

## Steps to Reproduce

1. [First step]
2. [Second step]
3. [And so on...]

## Expected Behavior

[What you expected to happen]

## Actual Behavior

[What actually happened]

## Screenshots

[If applicable, add screenshots to help explain the problem]

## Environment

- Browser: [e.g., Chrome, Firefox]
- Browser Version: [e.g., 89.0.4389.82]
- OS: [e.g., Windows 10, macOS Big Sur]
```

## Feature Requests

When requesting a new feature, please include:

1. A clear and descriptive title
2. Detailed description of the feature
3. Why this feature would be beneficial
4. Any alternatives you've considered

### Feature Request Template

```markdown
## Feature Description

[A clear and concise description of the feature you're requesting]

## Use Case

[Explain the use case for this feature]

## Benefits

[Describe the benefits this feature would bring to the project]

## Alternatives

[Describe any alternative solutions or features you've considered]
```

---

Thank you for contributing to Finance Manager! Your efforts help make this project better for everyone.