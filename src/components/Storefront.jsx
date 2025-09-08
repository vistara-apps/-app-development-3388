import React, { useState } from 'react'
import { ExternalLink, Eye, Edit, Palette, Share, Copy, Check } from 'lucide-react'

const mockStorefront = {
  name: "Alex's Digital Store",
  url: "creatify.store/alex-digital",
  theme: "dark",
  customDomain: "",
  description: "Discover amazing digital products curated from my X content!",
  products: [
    {
      id: 1,
      name: 'AI Writing Masterclass',
      price: 99,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
      status: 'published'
    },
    {
      id: 2,
      name: 'Productivity System Template',
      price: 29,
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400',
      status: 'published'
    },
    {
      id: 3,
      name: 'Social Media Growth Guide',
      price: 49,
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
      status: 'published'
    }
  ]
}

export default function Storefront() {
  const [storefront, setStorefront] = useState(mockStorefront)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('preview')

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(`https://${storefront.url}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const StorefrontPreview = () => (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg max-w-4xl mx-auto">
      {/* Storefront Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">{storefront.name}</h1>
        <p className="text-purple-100">{storefront.description}</p>
      </div>

      {/* Products Grid */}
      <div className="p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storefront.products.map(product => (
            <div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">${product.price}</span>
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Storefront</h1>
          <p className="text-gray-400 mt-1">Customize and manage your AI-generated storefront.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <button className="bg-purple-accent hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
            <ExternalLink className="w-5 h-5 mr-2" />
            Visit Live Store
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
            <Share className="w-5 h-5 mr-2" />
            Share
          </button>
        </div>
      </div>

      {/* Storefront URL */}
      <div className="bg-dark-surface p-4 rounded-lg border border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm mb-1">Your storefront URL</p>
            <p className="text-white font-mono">https://{storefront.url}</p>
          </div>
          <button
            onClick={handleCopyUrl}
            className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          {[
            { id: 'preview', name: 'Preview', icon: Eye },
            { id: 'customize', name: 'Customize', icon: Palette },
            { id: 'settings', name: 'Settings', icon: Edit }
          ].map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-accent text-purple-accent'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.name}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[600px]">
        {activeTab === 'preview' && (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-gray-400 mb-4">Live preview of your storefront</p>
            </div>
            <StorefrontPreview />
          </div>
        )}

        {activeTab === 'customize' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Customization Panel */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Theme Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Color Scheme
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="p-3 border-2 border-purple-accent rounded-lg bg-gradient-to-r from-purple-600 to-blue-600">
                        <span className="text-white text-sm">Dark</span>
                      </button>
                      <button className="p-3 border border-gray-600 rounded-lg bg-white">
                        <span className="text-gray-900 text-sm">Light</span>
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Store Name
                    </label>
                    <input
                      type="text"
                      value={storefront.name}
                      onChange={(e) => setStorefront({...storefront, name: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Description
                    </label>
                    <textarea
                      value={storefront.description}
                      onChange={(e) => setStorefront({...storefront, description: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Layout Options</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <button className="p-4 border-2 border-purple-accent rounded-lg bg-gray-800">
                      <div className="w-full h-8 bg-gray-600 rounded mb-2"></div>
                      <div className="grid grid-cols-3 gap-1">
                        <div className="h-6 bg-gray-600 rounded"></div>
                        <div className="h-6 bg-gray-600 rounded"></div>
                        <div className="h-6 bg-gray-600 rounded"></div>
                      </div>
                      <span className="text-xs text-gray-400 mt-2 block">Grid</span>
                    </button>
                    <button className="p-4 border border-gray-600 rounded-lg bg-gray-800">
                      <div className="w-full h-8 bg-gray-600 rounded mb-2"></div>
                      <div className="space-y-1">
                        <div className="h-4 bg-gray-600 rounded"></div>
                        <div className="h-4 bg-gray-600 rounded"></div>
                        <div className="h-4 bg-gray-600 rounded"></div>
                      </div>
                      <span className="text-xs text-gray-400 mt-2 block">List</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="lg:col-span-2">
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <div className="bg-white rounded-lg overflow-hidden transform scale-75 origin-top-left" style={{width: '133.33%'}}>
                  <StorefrontPreview />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">General Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Storefront URL
                  </label>
                  <div className="flex">
                    <span className="bg-gray-800 border border-gray-600 px-3 py-2 text-gray-400 border-r-0 rounded-l-lg">
                      creatify.store/
                    </span>
                    <input
                      type="text"
                      value="alex-digital"
                      className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-r-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Custom Domain (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="shop.yourdomain.com"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-accent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Connect your own domain for a professional look</p>
                </div>
              </div>
            </div>

            <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">SEO Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value="Alex's Digital Store - Premium Digital Products"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Meta Description
                  </label>
                  <textarea
                    value="Discover amazing digital products including AI writing courses, productivity templates, and social media guides."
                    rows={3}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                  />
                </div>
              </div>
            </div>

            <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Analytics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Google Analytics</p>
                    <p className="text-gray-400 text-sm">Track visitor behavior and conversions</p>
                  </div>
                  <button className="bg-purple-accent hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Connect
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Facebook Pixel</p>
                    <p className="text-gray-400 text-sm">Optimize ads and track conversions</p>
                  </div>
                  <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Connect
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}