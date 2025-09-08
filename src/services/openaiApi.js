import axios from 'axios'

const OPENAI_API_BASE_URL = 'https://api.openai.com/v1'
const apiKey = import.meta.env.VITE_OPENAI_API_KEY

// Create axios instance with default headers
const openaiClient = axios.create({
  baseURL: OPENAI_API_BASE_URL,
  headers: {
    'Authorization': `Bearer ${apiKey}`,
    'Content-Type': 'application/json'
  }
})

export const openaiService = {
  // Generate product description from tweet content
  async generateProductDescription(tweetText, productMentions, engagementData) {
    try {
      const prompt = `
Based on this tweet content and engagement data, generate a compelling product description for an e-commerce storefront:

Tweet: "${tweetText}"
Product mentions: ${productMentions.join(', ')}
Engagement: ${engagementData.likes} likes, ${engagementData.retweets} retweets, ${engagementData.replies} replies

Generate a product description that includes:
1. A catchy product name (max 60 characters)
2. A compelling description (100-200 words)
3. Key benefits (3-5 bullet points)
4. Suggested price range
5. Target audience

Format the response as JSON with the following structure:
{
  "name": "Product Name",
  "description": "Product description...",
  "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"],
  "suggestedPrice": 99,
  "targetAudience": "Target audience description"
}
`

      const response = await openaiClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert e-commerce copywriter who creates compelling product descriptions that convert browsers into buyers.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })

      const content = response.data.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('Error generating product description:', error)
      throw new Error('Failed to generate product description')
    }
  },

  // Generate product image prompt for DALL-E
  async generateProductImagePrompt(productName, description) {
    try {
      const prompt = `
Create a detailed image prompt for DALL-E to generate a professional product image for:

Product: ${productName}
Description: ${description}

Generate a prompt that will create a clean, professional, e-commerce style product image suitable for an online storefront. The image should be visually appealing and clearly represent the product.

Respond with just the image prompt, no additional text.
`

      const response = await openaiClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at creating detailed prompts for AI image generation that result in professional, commercial-quality product images.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 200,
        temperature: 0.5
      })

      return response.data.choices[0].message.content.trim()
    } catch (error) {
      console.error('Error generating image prompt:', error)
      throw new Error('Failed to generate image prompt')
    }
  },

  // Generate product image using DALL-E
  async generateProductImage(imagePrompt) {
    try {
      const response = await openaiClient.post('/images/generations', {
        model: 'dall-e-3',
        prompt: imagePrompt,
        n: 1,
        size: '1024x1024',
        quality: 'standard',
        style: 'natural'
      })

      return response.data.data[0].url
    } catch (error) {
      console.error('Error generating product image:', error)
      throw new Error('Failed to generate product image')
    }
  },

  // Analyze tweet content for product potential
  async analyzeTweetForProducts(tweetText, engagementMetrics) {
    try {
      const prompt = `
Analyze this tweet to determine if it contains potential products or services that could be monetized:

Tweet: "${tweetText}"
Engagement: ${engagementMetrics.likes} likes, ${engagementMetrics.retweets} retweets, ${engagementMetrics.replies} replies

Provide analysis in JSON format:
{
  "hasProductPotential": boolean,
  "confidence": number (0-100),
  "identifiedProducts": ["product1", "product2"],
  "reasoning": "explanation of why this tweet has/doesn't have product potential",
  "suggestedActions": ["action1", "action2"]
}
`

      const response = await openaiClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at identifying monetization opportunities in social media content. You help creators turn their content into revenue streams.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.3
      })

      const content = response.data.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('Error analyzing tweet:', error)
      throw new Error('Failed to analyze tweet content')
    }
  },

  // Generate storefront copy and branding
  async generateStorefrontBranding(userProfile, topProducts) {
    try {
      const prompt = `
Create branding and copy for a personal storefront based on this user profile and their top products:

User Profile:
- Username: ${userProfile.username}
- Bio: ${userProfile.description}
- Follower count: ${userProfile.public_metrics?.followers_count || 0}

Top Products: ${topProducts.map(p => p.name).join(', ')}

Generate branding in JSON format:
{
  "storeName": "Store name based on user's brand",
  "tagline": "Catchy tagline (max 80 characters)",
  "aboutSection": "About section for the storefront (150-250 words)",
  "welcomeMessage": "Welcome message for visitors",
  "brandColors": {
    "primary": "#hexcode",
    "secondary": "#hexcode",
    "accent": "#hexcode"
  }
}
`

      const response = await openaiClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a branding expert who creates cohesive brand identities for online storefronts that reflect the creator\'s personality and expertise.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.7
      })

      const content = response.data.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('Error generating storefront branding:', error)
      throw new Error('Failed to generate storefront branding')
    }
  }
}

// Helper functions for content optimization
export const contentOptimizer = {
  // Optimize product title for SEO and conversion
  optimizeProductTitle(title) {
    // Remove special characters, limit length, capitalize properly
    return title
      .replace(/[^\w\s-]/g, '')
      .trim()
      .substring(0, 60)
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
  },

  // Generate SEO-friendly product slug
  generateProductSlug(title) {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  },

  // Extract keywords from content
  extractKeywords(text) {
    const commonWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should']
    
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3 && !commonWords.includes(word))
      .reduce((acc, word) => {
        acc[word] = (acc[word] || 0) + 1
        return acc
      }, {})
  }
}
