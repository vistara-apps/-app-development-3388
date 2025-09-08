import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ProductManager from './components/ProductManager'
import Analytics from './components/Analytics'
import Storefront from './components/Storefront'
import Settings from './components/Settings'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'products':
        return <ProductManager />
      case 'analytics':
        return <Analytics />
      case 'storefront':
        return <Storefront />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex min-h-screen bg-dark-bg">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 ml-0 sm:ml-64">
        {renderContent()}
      </main>
    </div>
  )
}

export default App