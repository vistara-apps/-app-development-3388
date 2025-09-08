import React, { useState } from 'react'
import { TrendingUp, Users, ShoppingBag, DollarSign, Calendar } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const revenueData = [
  { date: '2024-01-01', revenue: 1200, orders: 24 },
  { date: '2024-01-02', revenue: 1800, orders: 32 },
  { date: '2024-01-03', revenue: 2400, orders: 45 },
  { date: '2024-01-04', revenue: 1900, orders: 38 },
  { date: '2024-01-05', revenue: 3200, orders: 58 },
  { date: '2024-01-06', revenue: 2800, orders: 52 },
  { date: '2024-01-07', revenue: 4100, orders: 67 },
]

const productPerformance = [
  { name: 'AI Writing Course', revenue: 4500, orders: 45 },
  { name: 'Productivity Template', revenue: 2100, orders: 70 },
  { name: 'Social Media Guide', revenue: 3200, orders: 64 },
  { name: 'Freelancer Contract', revenue: 1800, orders: 95 },
  { name: 'Design Templates', revenue: 2900, orders: 58 },
]

const trafficSources = [
  { name: 'X (Twitter)', value: 45, color: '#1DA1F2' },
  { name: 'Direct', value: 28, color: '#8B5CF6' },
  { name: 'Google', value: 15, color: '#10B981' },
  { name: 'LinkedIn', value: 8, color: '#0077B5' },
  { name: 'Other', value: 4, color: '#6B7280' },
]

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7d')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Analytics</h1>
          <p className="text-gray-400 mt-1">Track your storefront performance and insights.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-400" />
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-dark-surface border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-purple-accent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 3 months</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-white mt-1">$15,750</p>
              <p className="text-green-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12.5% vs last period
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
              <p className="text-gray-400 text-sm">Total Orders</p>
              <p className="text-2xl font-bold text-white mt-1">314</p>
              <p className="text-blue-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +8.3% vs last period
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
              <p className="text-gray-400 text-sm">Conversion Rate</p>
              <p className="text-2xl font-bold text-white mt-1">3.4%</p>
              <p className="text-purple-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +0.8% vs last period
              </p>
            </div>
            <div className="p-3 bg-purple-500 bg-opacity-20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Avg. Order Value</p>
              <p className="text-2xl font-bold text-white mt-1">$50.16</p>
              <p className="text-yellow-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +4.2% vs last period
              </p>
            </div>
            <div className="p-3 bg-yellow-500 bg-opacity-20 rounded-lg">
              <Users className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Revenue Over Time */}
        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Revenue & Orders Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff'
                }}
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#8B5CF6" 
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                name="Revenue ($)"
              />
              <Line 
                type="monotone" 
                dataKey="orders" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                name="Orders"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Traffic Sources</h3>
          <div className="flex flex-col lg:flex-row items-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={trafficSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  dataKey="value"
                >
                  {trafficSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 lg:ml-4">
              {trafficSources.map((source, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: source.color }}
                  ></div>
                  <span className="text-gray-300 text-sm">{source.name}</span>
                  <span className="text-white font-medium text-sm">{source.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Performance */}
      <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Product Performance</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={productPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="name" 
              stroke="#9CA3AF"
              angle={-45}
              textAnchor="end"
              height={100}
            />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Bar dataKey="revenue" fill="#8B5CF6" name="Revenue ($)" />
            <Bar dataKey="orders" fill="#3B82F6" name="Orders" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Metrics Table */}
      <div className="bg-dark-surface rounded-lg border border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-white">Detailed Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Conversion Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Avg. Order Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {productPerformance.map((product, index) => (
                <tr key={index} className="hover:bg-gray-800">
                  <td className="px-6 py-4 whitespace-nowrap text-white font-medium">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white">
                    ${product.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white">
                    {product.orders}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white">
                    {(Math.random() * 5 + 1).toFixed(1)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white">
                    ${(product.revenue / product.orders).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}