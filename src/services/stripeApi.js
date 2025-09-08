import { loadStripe } from '@stripe/stripe-js'

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

// Initialize Stripe
let stripePromise
const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(stripePublishableKey)
  }
  return stripePromise
}

export const stripeService = {
  // Create checkout session for product purchase
  async createCheckoutSession(product, customerEmail, successUrl, cancelUrl) {
    try {
      // In a real app, this would call your backend API
      // For now, we'll simulate the checkout process
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product: {
            name: product.name,
            description: product.description,
            price: product.price,
            currency: 'usd'
          },
          customer_email: customerEmail,
          success_url: successUrl,
          cancel_url: cancelUrl
        })
      })

      if (!response.ok) {
        throw new Error('Failed to create checkout session')
      }

      const session = await response.json()
      return session
    } catch (error) {
      console.error('Error creating checkout session:', error)
      throw new Error('Failed to create checkout session')
    }
  },

  // Redirect to Stripe Checkout
  async redirectToCheckout(sessionId) {
    try {
      const stripe = await getStripe()
      const { error } = await stripe.redirectToCheckout({
        sessionId: sessionId
      })

      if (error) {
        throw error
      }
    } catch (error) {
      console.error('Error redirecting to checkout:', error)
      throw new Error('Failed to redirect to checkout')
    }
  },

  // Create payment intent for custom checkout
  async createPaymentIntent(amount, currency = 'usd', metadata = {}) {
    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount * 100, // Convert to cents
          currency,
          metadata
        })
      })

      if (!response.ok) {
        throw new Error('Failed to create payment intent')
      }

      const paymentIntent = await response.json()
      return paymentIntent
    } catch (error) {
      console.error('Error creating payment intent:', error)
      throw new Error('Failed to create payment intent')
    }
  },

  // Confirm payment with card element
  async confirmPayment(clientSecret, cardElement, billingDetails) {
    try {
      const stripe = await getStripe()
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: billingDetails
        }
      })

      if (error) {
        throw error
      }

      return paymentIntent
    } catch (error) {
      console.error('Error confirming payment:', error)
      throw error
    }
  },

  // Get payment status
  async getPaymentStatus(paymentIntentId) {
    try {
      const response = await fetch(`/api/payment-status/${paymentIntentId}`)
      
      if (!response.ok) {
        throw new Error('Failed to get payment status')
      }

      const status = await response.json()
      return status
    } catch (error) {
      console.error('Error getting payment status:', error)
      throw new Error('Failed to get payment status')
    }
  },

  // Create customer
  async createCustomer(email, name, metadata = {}) {
    try {
      const response = await fetch('/api/create-customer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name,
          metadata
        })
      })

      if (!response.ok) {
        throw new Error('Failed to create customer')
      }

      const customer = await response.json()
      return customer
    } catch (error) {
      console.error('Error creating customer:', error)
      throw new Error('Failed to create customer')
    }
  },

  // Get customer payment methods
  async getCustomerPaymentMethods(customerId) {
    try {
      const response = await fetch(`/api/customer/${customerId}/payment-methods`)
      
      if (!response.ok) {
        throw new Error('Failed to get payment methods')
      }

      const paymentMethods = await response.json()
      return paymentMethods
    } catch (error) {
      console.error('Error getting payment methods:', error)
      throw new Error('Failed to get payment methods')
    }
  }
}

// Utility functions for Stripe integration
export const stripeUtils = {
  // Format price for display
  formatPrice(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount)
  },

  // Validate card number
  validateCardNumber(cardNumber) {
    // Remove spaces and non-digits
    const cleaned = cardNumber.replace(/\D/g, '')
    
    // Check length
    if (cleaned.length < 13 || cleaned.length > 19) {
      return false
    }

    // Luhn algorithm
    let sum = 0
    let isEven = false
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned.charAt(i), 10)
      
      if (isEven) {
        digit *= 2
        if (digit > 9) {
          digit -= 9
        }
      }
      
      sum += digit
      isEven = !isEven
    }
    
    return sum % 10 === 0
  },

  // Get card brand from number
  getCardBrand(cardNumber) {
    const cleaned = cardNumber.replace(/\D/g, '')
    
    if (/^4/.test(cleaned)) return 'visa'
    if (/^5[1-5]/.test(cleaned)) return 'mastercard'
    if (/^3[47]/.test(cleaned)) return 'amex'
    if (/^6/.test(cleaned)) return 'discover'
    
    return 'unknown'
  },

  // Format card number for display
  formatCardNumber(cardNumber) {
    const cleaned = cardNumber.replace(/\D/g, '')
    const match = cleaned.match(/(\d{1,4})(\d{1,4})?(\d{1,4})?(\d{1,4})?/)
    
    if (!match) return cardNumber
    
    return [match[1], match[2], match[3], match[4]]
      .filter(Boolean)
      .join(' ')
  },

  // Calculate application fee (for marketplace)
  calculateApplicationFee(amount, feePercentage = 2.9) {
    return Math.round(amount * (feePercentage / 100))
  }
}

// Mock backend API functions (replace with actual backend calls)
export const mockStripeBackend = {
  // Simulate creating checkout session
  async createCheckoutSession(productData) {
    // In production, this would be handled by your backend
    return {
      id: 'cs_test_' + Math.random().toString(36).substr(2, 9),
      url: 'https://checkout.stripe.com/pay/cs_test_example'
    }
  },

  // Simulate creating payment intent
  async createPaymentIntent(amount, currency) {
    return {
      id: 'pi_test_' + Math.random().toString(36).substr(2, 9),
      client_secret: 'pi_test_' + Math.random().toString(36).substr(2, 9) + '_secret_test',
      amount,
      currency,
      status: 'requires_payment_method'
    }
  },

  // Simulate webhook handling
  handleWebhook(event) {
    switch (event.type) {
      case 'payment_intent.succeeded':
        console.log('Payment succeeded:', event.data.object)
        break
      case 'payment_intent.payment_failed':
        console.log('Payment failed:', event.data.object)
        break
      case 'checkout.session.completed':
        console.log('Checkout completed:', event.data.object)
        break
      default:
        console.log('Unhandled event type:', event.type)
    }
  }
}
