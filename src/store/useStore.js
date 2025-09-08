import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabaseHelpers } from '../lib/supabase'

// Auth store
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      loading: false,
      error: null,

      // Actions
      setUser: (user) => set({ user }),
      setSession: (session) => set({ session }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      // Sign in with Twitter
      signInWithTwitter: async () => {
        set({ loading: true, error: null })
        try {
          const data = await supabaseHelpers.signInWithTwitter()
          return data
        } catch (error) {
          set({ error: error.message })
          throw error
        } finally {
          set({ loading: false })
        }
      },

      // Sign out
      signOut: async () => {
        set({ loading: true, error: null })
        try {
          await supabaseHelpers.signOut()
          set({ user: null, session: null })
        } catch (error) {
          set({ error: error.message })
          throw error
        } finally {
          set({ loading: false })
        }
      },

      // Get current user
      getCurrentUser: async () => {
        set({ loading: true, error: null })
        try {
          const user = await supabaseHelpers.getCurrentUser()
          set({ user })
          return user
        } catch (error) {
          set({ error: error.message, user: null })
          throw error
        } finally {
          set({ loading: false })
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, session: state.session })
    }
  )
)

// Products store
export const useProductsStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,
  filter: 'all', // all, approved, pending, rejected
  searchTerm: '',

  // Actions
  setProducts: (products) => set({ products }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setFilter: (filter) => set({ filter }),
  setSearchTerm: (searchTerm) => set({ searchTerm }),

  // Get filtered products
  getFilteredProducts: () => {
    const { products, filter, searchTerm } = get()
    let filtered = products

    // Apply status filter
    if (filter !== 'all') {
      filtered = filtered.filter(product => product.status === filter)
    }

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      )
    }

    return filtered
  },

  // Fetch products
  fetchProducts: async (userId) => {
    set({ loading: true, error: null })
    try {
      const products = await supabaseHelpers.getProducts(userId)
      set({ products })
      return products
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Create product
  createProduct: async (productData) => {
    set({ loading: true, error: null })
    try {
      const product = await supabaseHelpers.createProduct(productData)
      set(state => ({ products: [product, ...state.products] }))
      return product
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Update product
  updateProduct: async (productId, updates) => {
    set({ loading: true, error: null })
    try {
      const updatedProduct = await supabaseHelpers.updateProduct(productId, updates)
      set(state => ({
        products: state.products.map(p =>
          p.productId === productId ? updatedProduct : p
        )
      }))
      return updatedProduct
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Approve product
  approveProduct: async (productId) => {
    return get().updateProduct(productId, { status: 'approved' })
  },

  // Reject product
  rejectProduct: async (productId) => {
    return get().updateProduct(productId, { status: 'rejected' })
  }
}))

// Orders store
export const useOrdersStore = create((set, get) => ({
  orders: [],
  loading: false,
  error: null,

  // Actions
  setOrders: (orders) => set({ orders }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // Fetch orders
  fetchOrders: async (userId) => {
    set({ loading: true, error: null })
    try {
      const orders = await supabaseHelpers.getOrders(userId)
      set({ orders })
      return orders
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Create order
  createOrder: async (orderData) => {
    set({ loading: true, error: null })
    try {
      const order = await supabaseHelpers.createOrder(orderData)
      set(state => ({ orders: [order, ...state.orders] }))
      return order
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Get order statistics
  getOrderStats: () => {
    const { orders } = get()
    const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0)
    const totalOrders = orders.length
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

    return {
      totalRevenue,
      totalOrders,
      averageOrderValue,
      recentOrders: orders.slice(0, 5)
    }
  }
}))

// Analytics store
export const useAnalyticsStore = create((set, get) => ({
  analytics: {
    revenue: [],
    products: [],
    traffic: [],
    conversions: []
  },
  loading: false,
  error: null,
  dateRange: '30d', // 7d, 30d, 90d, 1y

  // Actions
  setAnalytics: (analytics) => set({ analytics }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setDateRange: (dateRange) => set({ dateRange }),

  // Fetch analytics data
  fetchAnalytics: async (userId, dateRange) => {
    set({ loading: true, error: null })
    try {
      // In a real app, this would fetch from your analytics API
      // For now, we'll generate mock data
      const analytics = generateMockAnalytics(dateRange)
      set({ analytics })
      return analytics
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Get revenue trend
  getRevenueTrend: () => {
    const { analytics } = get()
    const current = analytics.revenue.slice(-7).reduce((sum, day) => sum + day.revenue, 0)
    const previous = analytics.revenue.slice(-14, -7).reduce((sum, day) => sum + day.revenue, 0)
    const change = previous > 0 ? ((current - previous) / previous) * 100 : 0

    return {
      current,
      previous,
      change,
      trend: change >= 0 ? 'up' : 'down'
    }
  }
}))

// X Post Analysis store
export const useXAnalysisStore = create((set, get) => ({
  analyses: [],
  loading: false,
  error: null,
  isAnalyzing: false,

  // Actions
  setAnalyses: (analyses) => set({ analyses }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),

  // Fetch post analyses
  fetchAnalyses: async (userId) => {
    set({ loading: true, error: null })
    try {
      const analyses = await supabaseHelpers.getPostAnalysis(userId)
      set({ analyses })
      return analyses
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Create post analysis
  createAnalysis: async (analysisData) => {
    set({ loading: true, error: null })
    try {
      const analysis = await supabaseHelpers.createPostAnalysis(analysisData)
      set(state => ({ analyses: [analysis, ...state.analyses] }))
      return analysis
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  // Start analysis process
  startAnalysis: async (userId, xHandle) => {
    set({ isAnalyzing: true, error: null })
    try {
      // This would integrate with X API and OpenAI
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock analysis result
      const mockAnalysis = {
        userId,
        postId: 'mock_post_' + Date.now(),
        tweetText: 'Just launched my new productivity course! 🚀',
        engagementMetrics: { likes: 245, retweets: 67, replies: 23 },
        identifiedProducts: ['Productivity Course', 'Time Management Guide'],
        createdAt: new Date().toISOString()
      }

      const analysis = await get().createAnalysis(mockAnalysis)
      return analysis
    } catch (error) {
      set({ error: error.message })
      throw error
    } finally {
      set({ isAnalyzing: false })
    }
  }
}))

// UI store for global UI state
export const useUIStore = create((set) => ({
  sidebarOpen: false,
  theme: 'dark',
  notifications: [],

  // Actions
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
  addNotification: (notification) => set(state => ({
    notifications: [...state.notifications, { ...notification, id: Date.now() }]
  })),
  removeNotification: (id) => set(state => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
  clearNotifications: () => set({ notifications: [] })
}))

// Helper function to generate mock analytics data
function generateMockAnalytics(dateRange) {
  const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : dateRange === '90d' ? 90 : 365
  const revenue = []
  const traffic = []

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    revenue.push({
      date: date.toISOString().split('T')[0],
      revenue: Math.floor(Math.random() * 500) + 100
    })

    traffic.push({
      date: date.toISOString().split('T')[0],
      visitors: Math.floor(Math.random() * 200) + 50,
      pageViews: Math.floor(Math.random() * 500) + 100
    })
  }

  return {
    revenue,
    traffic,
    products: [
      { name: 'AI Writing Course', sales: 45, revenue: 2250 },
      { name: 'Productivity Template', sales: 32, revenue: 960 },
      { name: 'Social Media Guide', sales: 28, revenue: 1400 }
    ],
    conversions: {
      rate: 3.2,
      total: 156,
      trend: 'up'
    }
  }
}
