import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database schema types
export const TABLES = {
  USERS: 'users',
  PRODUCTS: 'products', 
  ORDERS: 'orders',
  X_POST_ANALYSIS: 'x_post_analysis'
}

// Helper functions for common operations
export const supabaseHelpers = {
  // User operations
  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  },

  async signInWithTwitter() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'twitter',
      options: {
        redirectTo: `${import.meta.env.VITE_APP_URL}/auth/callback`
      }
    })
    if (error) throw error
    return data
  },

  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  // Product operations
  async getProducts(userId) {
    const { data, error } = await supabase
      .from(TABLES.PRODUCTS)
      .select('*')
      .eq('userId', userId)
      .order('createdAt', { ascending: false })
    
    if (error) throw error
    return data
  },

  async createProduct(product) {
    const { data, error } = await supabase
      .from(TABLES.PRODUCTS)
      .insert([product])
      .select()
    
    if (error) throw error
    return data[0]
  },

  async updateProduct(productId, updates) {
    const { data, error } = await supabase
      .from(TABLES.PRODUCTS)
      .update(updates)
      .eq('productId', productId)
      .select()
    
    if (error) throw error
    return data[0]
  },

  // Order operations
  async getOrders(userId) {
    const { data, error } = await supabase
      .from(TABLES.ORDERS)
      .select(`
        *,
        products (*)
      `)
      .eq('userId', userId)
      .order('createdAt', { ascending: false })
    
    if (error) throw error
    return data
  },

  async createOrder(order) {
    const { data, error } = await supabase
      .from(TABLES.ORDERS)
      .insert([order])
      .select()
    
    if (error) throw error
    return data[0]
  },

  // X Post Analysis operations
  async getPostAnalysis(userId) {
    const { data, error } = await supabase
      .from(TABLES.X_POST_ANALYSIS)
      .select('*')
      .eq('userId', userId)
      .order('createdAt', { ascending: false })
    
    if (error) throw error
    return data
  },

  async createPostAnalysis(analysis) {
    const { data, error } = await supabase
      .from(TABLES.X_POST_ANALYSIS)
      .insert([analysis])
      .select()
    
    if (error) throw error
    return data[0]
  }
}
