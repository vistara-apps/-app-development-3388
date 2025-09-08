# X Creatify

**Turn your X content into a storefront, effortlessly.**

X Creatify analyzes your X (Twitter) presence to automatically generate and deploy a functional storefront, monetizing your best content.

## 🚀 Features

### Core Features
- **AI Content Analysis**: Leverages AI to scan your X profile, identifying top-performing tweets and comments that mention products or services
- **Automated Storefront Generation**: Creates a professional-looking online store in minutes based on your analyzed content
- **Integrated Payment & Analytics**: Seamless transactions with Stripe integration and built-in performance tracking
- **User Content Control**: Review and approve AI-identified products before they appear on your storefront

### Technical Features
- React 18 with Vite for fast development
- Tailwind CSS for responsive design
- Supabase for backend and authentication
- Zustand for state management
- X API integration for content analysis
- OpenAI API for product generation
- Stripe for payment processing

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm/yarn
- Supabase account
- X Developer account with API access
- OpenAI API account
- Stripe account

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd x-creatify
npm install
```

### 2. Environment Configuration

Copy the example environment file and configure your API keys:

```bash
cp .env.example .env
```

Fill in your environment variables:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# X (Twitter) API Configuration
VITE_X_API_KEY=your_x_api_key
VITE_X_API_SECRET=your_x_api_secret
VITE_X_BEARER_TOKEN=your_x_bearer_token

# OpenAI API Configuration
VITE_OPENAI_API_KEY=your_openai_api_key

# Stripe Configuration
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# App Configuration
VITE_APP_URL=http://localhost:5173
VITE_API_URL=http://localhost:5173/api
```

### 3. Database Setup

1. Create a new Supabase project
2. Run the database schema:

```bash
# Copy the contents of database/schema.sql and run it in your Supabase SQL editor
```

3. Enable authentication providers in Supabase:
   - Go to Authentication > Providers
   - Enable Twitter OAuth
   - Configure with your X API credentials

### 4. API Configuration

#### X (Twitter) API Setup
1. Create a Twitter Developer account
2. Create a new app in the Twitter Developer Portal
3. Generate API keys and bearer token
4. Set up OAuth 2.0 with appropriate scopes

#### OpenAI API Setup
1. Create an OpenAI account
2. Generate an API key
3. Ensure you have access to GPT-4 and DALL-E 3

#### Stripe Setup
1. Create a Stripe account
2. Get your publishable key from the dashboard
3. Set up webhooks for payment events (optional)

### 5. Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── AuthButton.jsx   # Authentication component
│   ├── ContentAnalysis.jsx # AI content analysis
│   ├── Dashboard.jsx    # Main dashboard
│   ├── ProductManager.jsx # Product management
│   └── ...
├── services/           # API services
│   ├── xApi.js         # X API integration
│   ├── openaiApi.js    # OpenAI API integration
│   ├── stripeApi.js    # Stripe integration
│   └── ...
├── store/              # State management
│   └── useStore.js     # Zustand stores
├── lib/                # Utilities
│   └── supabase.js     # Supabase client
└── styles/             # CSS files

database/
└── schema.sql          # Database schema

public/                 # Static assets
```

## 🔧 Configuration

### Tailwind CSS
The project uses a custom design system with the following tokens:
- Colors: Dark theme with purple accent
- Typography: Responsive text scales
- Spacing: Consistent spacing system
- Components: Reusable UI components

### State Management
Uses Zustand for state management with the following stores:
- `useAuthStore`: Authentication state
- `useProductsStore`: Product management
- `useOrdersStore`: Order tracking
- `useAnalyticsStore`: Analytics data
- `useXAnalysisStore`: Content analysis

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting provider
3. Configure environment variables in your hosting dashboard

### Database (Supabase)
- Database is automatically managed by Supabase
- Ensure RLS policies are properly configured
- Set up database backups if needed

### API Integrations
- Ensure all API keys are properly configured in production
- Set up webhook endpoints for Stripe if using payment processing
- Configure CORS settings for your domain

## 📊 Business Model

**Freemium Subscription Model:**
- **Free**: Basic storefront (10 products, limited analytics)
- **Pro**: $15/month - Unlimited products, advanced analytics, customization
- **Enterprise**: Custom pricing - Dedicated support, custom solutions

## 🔒 Security

- Row Level Security (RLS) enabled on all database tables
- API keys stored securely in environment variables
- Authentication handled by Supabase Auth
- Payment processing secured by Stripe

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in the `/docs` folder
- Review the API documentation for integrations

## 🔄 Roadmap

- [ ] Advanced analytics dashboard
- [ ] Custom domain support
- [ ] Multi-language support
- [ ] Mobile app
- [ ] Advanced AI features
- [ ] Marketplace integration
