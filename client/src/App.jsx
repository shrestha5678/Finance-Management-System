import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Layout Components
import Navbar from './components/layout/Navbar'
import Sidebar from './components/layout/Sidebar'
import Footer from './components/layout/Footer'
import HelpModal from './components/HelpModal'

// Page Components
import Dashboard from './pages/Dashboard'
import Stocks from './pages/Stocks'
import Calculators from './pages/Calculators'
import AIAdvisor from './pages/AIAdvisor'
import NotFound from './pages/NotFound'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const toggleHelpModal = () => {
    setShowHelpModal(!showHelpModal)
  }

  return (
    <Router>
      <div className="app-container">
        <Navbar toggleSidebar={toggleSidebar} toggleHelpModal={toggleHelpModal} />
        <div className="main-content">
          <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/stocks" element={<Stocks />} />
              <Route path="/calculators" element={<Calculators />} />
              <Route path="/calculators/:type" element={<Calculators />} />
              <Route path="/ai-advisor" element={<AIAdvisor />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
        <Footer />  
      </div>
      {showHelpModal && <HelpModal onClose={toggleHelpModal} />}
    </Router>
  )
}

export default App
