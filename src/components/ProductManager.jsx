import React, { useState } from 'react'
import { Check, X, Edit, ExternalLink, Plus, Search } from 'lucide-react'

const mockProducts = [
  {
    id: 1,
    name: 'AI Writing Masterclass',
    description: 'Complete course on using AI for content creation',
    price: 99,
    status: 'approved',
    sourceTweet: 'Just finished creating the most comprehensive AI writing course...',
    engagement: { likes: 245, retweets: 67, replies: 23 },
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
  },
  {
    id: 2,
    name: 'Productivity System Template',
    description: 'Notion template for organizing your life and work',
    price: 29,
    status: 'pending',
    sourceTag: 'Just launched my new productivity system...',
    engagement: { likes: 189, retweets: 45, replies: 12 },
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400',
  },
  {
    id: 3,
    name: 'Social Media Growth Guide',
    description: 'Step-by-step guide to grow your social media presence',
    price: 49,
    status: 'pending',
    sourcePost: 'Been using this strategy to grow my following by 300%...',
    engagement: { likes: 312, retweets: 89, replies: 34 },
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
  },
  {
    id: 4,
    name: 'Freelancer Contract Template',
    description: 'Legal contract template for freelancers',
    price: 19,
    status: 'rejected',
    sourcePost: 'This contract template saved me thousands in legal fees...',
    engagement: { likes: 156, retweets: 23, replies: 8 },
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400',
  },
]

export default function ProductManager() {
  const [products, setProducts] = useState(mockProducts)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const handleStatusChange = (id, newStatus) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, status: newStatus } : product
    ))
  }

  const filteredProducts = products.filter(product => {
    const matchesFilter = filter === 'all' || product.status === filter
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-400 bg-green-400/20'
      case 'pending': return 'text-yellow-400 bg-yellow-400/20'
      case 'rejected': return 'text-red-400 bg-red-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Product Manager</h1>
          <p className="text-gray-400 mt-1">Review and manage AI-identified products from your X content.</p>
        </div>
        <button className="mt-4 sm:mt-0 bg-purple-accent hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Add Manual Product
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-accent"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                filter === status
                  ? 'bg-purple-accent text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-white border border-gray-700'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-dark-surface border border-gray-700 rounded-lg overflow-hidden">
            <div className="relative">
              <img 
                src={product.imageUrl} 
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                {product.status}
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white mb-2">{product.name}</h3>
              <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-bold text-white">${product.price}</span>
                <div className="flex items-center space-x-4 text-xs text-gray-400">
                  <span>❤️ {product.engagement.likes}</span>
                  <span>🔄 {product.engagement.retweets}</span>
                  <span>💬 {product.engagement.replies}</span>
                </div>
              </div>

              <div className="bg-gray-800 p-3 rounded-lg mb-4">
                <p className="text-gray-300 text-sm italic">
                  "{product.sourcePost || product.sourcePost || product.sourcePost}"
                </p>
                <button className="text-purple-400 hover:text-purple-300 text-xs mt-1 flex items-center">
                  View original <ExternalLink className="w-3 h-3 ml-1" />
                </button>
              </div>

              {product.status === 'pending' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStatusChange(product.id, 'approved')}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 mr-1" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(product.id, 'rejected')}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Reject
                  </button>
                </div>
              )}

              {product.status === 'approved' && (
                <div className="flex gap-2">
                  <button className="flex-1 bg-purple-accent hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </button>
                  <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              )}

              {product.status === 'rejected' && (
                <button
                  onClick={() => handleStatusChange(product.id, 'pending')}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Review Again
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No products found</h3>
          <p className="text-gray-400">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  )
}