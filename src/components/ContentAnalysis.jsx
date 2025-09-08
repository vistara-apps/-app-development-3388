import React, { useState, useEffect } from 'react'
import { Search, TrendingUp, MessageCircle, Heart, Repeat2, ExternalLink, Loader2, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuthStore, useXAnalysisStore, useProductsStore } from '../store/useStore'
import { xApiService, tweetAnalyzer } from '../services/xApi'
import { openaiService } from '../services/openaiApi'
import toast from 'react-hot-toast'

export default function ContentAnalysis() {
  const { user } = useAuthStore()
  const { 
    analyses, 
    loading, 
    error, 
    isAnalyzing, 
    fetchAnalyses, 
    startAnalysis,
    createAnalysis 
  } = useXAnalysisStore()
  const { createProduct } = useProductsStore()
  
  const [selectedAnalysis, setSelectedAnalysis] = useState(null)
  const [generatingProduct, setGeneratingProduct] = useState(false)

  useEffect(() => {
    if (user) {
      fetchAnalyses(user.id)
    }
  }, [user, fetchAnalyses])

  const handleAnalyzeContent = async () => {
    if (!user?.user_metadata?.user_name) {
      toast.error('X username not found. Please reconnect your account.')
      return
    }

    try {
      const xHandle = user.user_metadata.user_name
      await startAnalysis(user.id, xHandle)
      toast.success('Content analysis completed!')
    } catch (error) {
      toast.error('Failed to analyze content: ' + error.message)
    }
  }

  const handleGenerateProduct = async (analysis) => {
    setGeneratingProduct(true)
    setSelectedAnalysis(analysis.id)
    
    try {
      // Generate product description using OpenAI
      const productData = await openaiService.generateProductDescription(
        analysis.tweetText,
        analysis.identifiedProducts,
        analysis.engagementMetrics
      )

      // Generate product image
      const imagePrompt = await openaiService.generateProductImagePrompt(
        productData.name,
        productData.description
      )
      const imageUrl = await openaiService.generateProductImage(imagePrompt)

      // Create product in database
      const product = await createProduct({
        userId: user.id,
        name: productData.name,
        description: productData.description,
        price: productData.suggestedPrice,
        imageUrl: imageUrl,
        xPostUrl: `https://twitter.com/${user.user_metadata.user_name}/status/${analysis.postId}`,
        status: 'pending',
        benefits: productData.benefits,
        targetAudience: productData.targetAudience,
        sourceAnalysisId: analysis.id
      })

      toast.success(`Product "${product.name}" created successfully!`)
    } catch (error) {
      toast.error('Failed to generate product: ' + error.message)
    } finally {
      setGeneratingProduct(false)
      setSelectedAnalysis(null)
    }
  }

  const getEngagementScore = (engagement) => {
    if (!engagement) return 0
    return (engagement.likes || 0) + ((engagement.retweets || 0) * 2) + ((engagement.replies || 0) * 1.5)
  }

  const getProductPotential = (analysis) => {
    const engagementScore = getEngagementScore(analysis.engagementMetrics)
    const hasProducts = analysis.identifiedProducts?.length > 0
    const isPromotional = tweetAnalyzer.isPromotionalTweet(analysis.tweetText)
    
    let potential = 0
    
    // Base score from engagement
    if (engagementScore > 500) potential += 40
    else if (engagementScore > 200) potential += 30
    else if (engagementScore > 50) potential += 20
    else potential += 10
    
    // Bonus for product mentions
    if (hasProducts) potential += 30
    
    // Bonus for promotional content
    if (isPromotional) potential += 20
    
    // Bonus for product keywords
    const productMentions = tweetAnalyzer.extractProductMentions(analysis.tweetText)
    potential += Math.min(productMentions.length * 5, 20)
    
    return Math.min(potential, 100)
  }

  if (loading && analyses.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-purple-accent" />
        <span className="ml-2 text-gray-400">Loading analysis...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Content Analysis</h2>
          <p className="text-gray-400 mt-1">AI-powered analysis of your X posts for product opportunities</p>
        </div>
        <button
          onClick={handleAnalyzeContent}
          disabled={isAnalyzing || !user}
          className="mt-4 sm:mt-0 bg-purple-accent hover:bg-purple-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Analyze Recent Posts'
          )}
        </button>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
            <span className="text-red-400">{error}</span>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && analyses.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No Analysis Yet</h3>
          <p className="text-gray-400 mb-6">
            Start by analyzing your recent X posts to discover product opportunities.
          </p>
          <button
            onClick={handleAnalyzeContent}
            disabled={!user}
            className="bg-purple-accent hover:bg-purple-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Analyze My Posts
          </button>
        </div>
      )}

      {/* Analysis Results */}
      <div className="space-y-4">
        {analyses.map(analysis => {
          const productPotential = getProductPotential(analysis)
          const engagementScore = getEngagementScore(analysis.engagementMetrics)
          
          return (
            <div key={analysis.id} className="bg-dark-surface p-6 rounded-lg border border-gray-700">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <p className="text-white mb-4">{analysis.tweetText}</p>
                  
                  {/* Engagement Metrics */}
                  <div className="flex items-center space-x-6 mb-4">
                    <div className="flex items-center text-gray-400">
                      <Heart className="w-4 h-4 mr-1" />
                      <span>{analysis.engagementMetrics?.likes || 0}</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Repeat2 className="w-4 h-4 mr-1" />
                      <span>{analysis.engagementMetrics?.retweets || 0}</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      <span>{analysis.engagementMetrics?.replies || 0}</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      <span>{Math.round(engagementScore)} score</span>
                    </div>
                  </div>

                  {/* Product Potential */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-400">Product Potential</span>
                      <span className="text-sm font-medium text-white">{productPotential}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          productPotential >= 80 ? 'bg-green-500' :
                          productPotential >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${productPotential}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Identified Products */}
                  {analysis.identifiedProducts && analysis.identifiedProducts.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-2">Identified Products</h4>
                      <div className="flex flex-wrap gap-2">
                        {analysis.identifiedProducts.map((product, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-purple-accent/20 text-purple-300 rounded-full text-sm"
                          >
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-green-400">Analyzed</span>
                  </div>
                  
                  {productPotential >= 60 && (
                    <button
                      onClick={() => handleGenerateProduct(analysis)}
                      disabled={generatingProduct && selectedAnalysis === analysis.id}
                      className="bg-purple-accent hover:bg-purple-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                    >
                      {generatingProduct && selectedAnalysis === analysis.id ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        'Generate Product'
                      )}
                    </button>
                  )}
                  
                  <button className="flex items-center text-blue-400 hover:text-blue-300 text-sm">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    View Tweet
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
