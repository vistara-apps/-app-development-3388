import React from 'react'
import { TrendingUp, Users, DollarSign, ShoppingBag, ExternalLink } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 1200 },
  { month: 'Feb', revenue: 1800 },
  { month: 'Mar', revenue: 2400 },
  { month: 'Apr', revenue: 3200 },
  { month: 'May', revenue: 2800 },
  { month: 'Jun', revenue: 4100 },
]

const topProducts = [
  { name: 'AI Writing Course', sales: 45, revenue: 2250 },
  { name: 'Productivity Template', sales: 32, revenue: 960 },
  { name: 'Social Media Guide', sales: 28, revenue: 1400 },
  { name: 'Coding Bootcamp', sales: 15, revenue: 1500 },
]

const recentActivity = [
  { action: 'New product identified', tweet: 'Just launched my new productivity system...', time: '2 hours ago' },
  { action: 'Sale completed', product: 'AI Writing Course', time: '4 hours ago' },
  { action: 'Tweet analyzed', tweet: 'Been using this amazing tool for months...', time: '6 hours ago' },
  { action: 'Product updated', product: 'Social Media Guide', time: '1 day ago' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-1">Welcome back! Here's your storefront overview.</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="bg-purple-accent hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
            Analyze New Posts
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-white mt-1">$15,750</p>
              <p className="text-green-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12.5%
              </p>
            </div>
            <div className="p-3 bg-green-500 bg-opacity-20 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Products Sold</p>
              <p className="text-2xl font-bold text-white mt-1">320</p>
              <p className="text-blue-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +8.3%
              </p>
            </div>
            <div className="p-3 bg-blue-500 bg-opacity-20 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Products</p>
              <p className="text-2xl font-bold text-white mt-1">12</p>
              <p className="text-purple-400 text-sm mt-1">
                3 pending review
              </p>
            </div>
            <div className="p-3 bg-purple-500 bg-opacity-20 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Storefront Visits</p>
              <p className="text-2xl font-bold text-white mt-1">2,847</p>
              <p className="text-yellow-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +15.2%
              </p>
            </div>
            <div className="p-3 bg-yellow-500 bg-opacity-20 rounded-lg">
              <Users className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#8B5CF6" 
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Top Products</h3>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <div>
                  <p className="text-white font-medium">{product.name}</p>
                  <p className="text-gray-400 text-sm">{product.sales} sales</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">${product.revenue}</p>
                  <button className="text-purple-400 hover:text-purple-300 text-sm">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 hover:bg-gray-800 rounded-lg transition-colors">
              <div className="w-2 h-2 bg-purple-accent rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-white font-medium">{activity.action}</p>
                {activity.tweet && (
                  <p className="text-gray-400 text-sm mt-1">"{activity.tweet}"</p>
                )}
                {activity.product && (
                  <p className="text-gray-400 text-sm mt-1">{activity.product}</p>
                )}
              </div>
              <span className="text-gray-500 text-xs">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}