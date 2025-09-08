import axios from 'axios'

const X_API_BASE_URL = 'https://api.twitter.com/2'
const bearerToken = import.meta.env.VITE_X_BEARER_TOKEN

// Create axios instance with default headers
const xApiClient = axios.create({
  baseURL: X_API_BASE_URL,
  headers: {
    'Authorization': `Bearer ${bearerToken}`,
    'Content-Type': 'application/json'
  }
})

export const xApiService = {
  // Get user by username
  async getUserByUsername(username) {
    try {
      const response = await xApiClient.get(`/users/by/username/${username}`, {
        params: {
          'user.fields': 'created_at,description,entities,id,location,name,pinned_tweet_id,profile_image_url,protected,public_metrics,url,username,verified,verified_type'
        }
      })
      return response.data
    } catch (error) {
      console.error('Error fetching user:', error)
      throw new Error('Failed to fetch user data from X API')
    }
  },

  // Get user's tweets
  async getUserTweets(userId, options = {}) {
    try {
      const params = {
        max_results: options.maxResults || 10,
        'tweet.fields': 'created_at,author_id,context_annotations,conversation_id,entities,geo,id,in_reply_to_user_id,lang,public_metrics,referenced_tweets,reply_settings,source,text,withheld',
        'user.fields': 'created_at,description,entities,id,location,name,pinned_tweet_id,profile_image_url,protected,public_metrics,url,username,verified,verified_type',
        'expansions': 'author_id,referenced_tweets.id,referenced_tweets.id.author_id',
        ...options.params
      }

      const response = await xApiClient.get(`/users/${userId}/tweets`, { params })
      return response.data
    } catch (error) {
      console.error('Error fetching user tweets:', error)
      throw new Error('Failed to fetch tweets from X API')
    }
  },

  // Get user's liked tweets
  async getUserLikedTweets(userId, options = {}) {
    try {
      const params = {
        max_results: options.maxResults || 10,
        'tweet.fields': 'created_at,author_id,context_annotations,conversation_id,entities,geo,id,in_reply_to_user_id,lang,public_metrics,referenced_tweets,reply_settings,source,text,withheld',
        'user.fields': 'created_at,description,entities,id,location,name,pinned_tweet_id,profile_image_url,protected,public_metrics,url,username,verified,verified_type',
        'expansions': 'author_id,referenced_tweets.id,referenced_tweets.id.author_id',
        ...options.params
      }

      const response = await xApiClient.get(`/users/${userId}/liked_tweets`, { params })
      return response.data
    } catch (error) {
      console.error('Error fetching liked tweets:', error)
      throw new Error('Failed to fetch liked tweets from X API')
    }
  },

  // Get tweet by ID
  async getTweetById(tweetId) {
    try {
      const response = await xApiClient.get(`/tweets/${tweetId}`, {
        params: {
          'tweet.fields': 'created_at,author_id,context_annotations,conversation_id,entities,geo,id,in_reply_to_user_id,lang,public_metrics,referenced_tweets,reply_settings,source,text,withheld',
          'user.fields': 'created_at,description,entities,id,location,name,pinned_tweet_id,profile_image_url,protected,public_metrics,url,username,verified,verified_type',
          'expansions': 'author_id,referenced_tweets.id,referenced_tweets.id.author_id'
        }
      })
      return response.data
    } catch (error) {
      console.error('Error fetching tweet:', error)
      throw new Error('Failed to fetch tweet from X API')
    }
  },

  // Search tweets
  async searchTweets(query, options = {}) {
    try {
      const params = {
        query,
        max_results: options.maxResults || 10,
        'tweet.fields': 'created_at,author_id,context_annotations,conversation_id,entities,geo,id,in_reply_to_user_id,lang,public_metrics,referenced_tweets,reply_settings,source,text,withheld',
        'user.fields': 'created_at,description,entities,id,location,name,pinned_tweet_id,profile_image_url,protected,public_metrics,url,username,verified,verified_type',
        'expansions': 'author_id,referenced_tweets.id,referenced_tweets.id.author_id',
        ...options.params
      }

      const response = await xApiClient.get('/tweets/search/recent', { params })
      return response.data
    } catch (error) {
      console.error('Error searching tweets:', error)
      throw new Error('Failed to search tweets from X API')
    }
  }
}

// Helper functions for analyzing tweet content
export const tweetAnalyzer = {
  // Extract potential product mentions from tweet text
  extractProductMentions(tweetText) {
    const productKeywords = [
      'course', 'template', 'guide', 'ebook', 'book', 'tutorial', 
      'masterclass', 'workshop', 'coaching', 'consulting', 'service',
      'tool', 'app', 'software', 'plugin', 'extension', 'script',
      'design', 'logo', 'brand', 'website', 'landing page',
      'newsletter', 'subscription', 'membership', 'community'
    ]

    const mentions = []
    const lowerText = tweetText.toLowerCase()

    productKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) {
        mentions.push(keyword)
      }
    })

    return mentions
  },

  // Calculate engagement score
  calculateEngagementScore(publicMetrics) {
    const { like_count = 0, retweet_count = 0, reply_count = 0, quote_count = 0 } = publicMetrics
    
    // Weighted engagement score
    return (like_count * 1) + (retweet_count * 3) + (reply_count * 2) + (quote_count * 2)
  },

  // Extract URLs from tweet entities
  extractUrls(entities) {
    if (!entities || !entities.urls) return []
    
    return entities.urls.map(url => ({
      url: url.expanded_url || url.url,
      displayUrl: url.display_url,
      title: url.title,
      description: url.description
    }))
  },

  // Check if tweet contains promotional content
  isPromotionalTweet(tweetText) {
    const promotionalKeywords = [
      'buy', 'purchase', 'get', 'download', 'free', 'discount',
      'sale', 'offer', 'deal', 'limited time', 'exclusive',
      'launch', 'available now', 'check out', 'link in bio'
    ]

    const lowerText = tweetText.toLowerCase()
    return promotionalKeywords.some(keyword => lowerText.includes(keyword))
  }
}
