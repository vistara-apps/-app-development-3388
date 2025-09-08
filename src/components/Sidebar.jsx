import React from 'react'
import { 
  LayoutDashboard, 
  Package, 
  BarChart3, 
  Store, 
  Settings, 
  X,
  Sparkles
} from 'lucide-react'

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', name: 'Products', icon: Package },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  { id: 'storefront', name: 'Storefront', icon: Store },
  { id: 'settings', name: 'Settings', icon: Settings },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <>
      {/* Mobile backdrop */}
      <div className="fixed inset-0 z-40 lg:hidden" aria-hidden="true">
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75"></div>
      </div>

      {/* Sidebar */}
      <div className="fixed top-0 left-0 z-50 w-64 h-full bg-dark-surface border-r border-gray-700 transform transition-transform duration-200 ease-in-out sm:translate-x-0">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-accent to-blue-accent rounded-lg flex items-center justify-center">
              <X className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Creatify</span>
          </div>
        </div>

        <nav className="mt-8 px-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-purple-accent text-white'
                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <div className="bg-gradient-to-r from-purple-accent to-blue-accent p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="w-5 h-5 text-white" />
              <span className="text-sm font-medium text-white">Pro Features</span>
            </div>
            <p className="text-xs text-gray-200 mb-3">
              Unlock unlimited products and advanced analytics
            </p>
            <button className="w-full bg-white text-purple-accent font-medium py-2 px-4 rounded-lg text-sm hover:bg-gray-100 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </>
  )
}