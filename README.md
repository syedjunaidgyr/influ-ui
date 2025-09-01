# Influ - Influencer Marketing Platform

A comprehensive Next.js-based influencer marketing platform that connects brands with authentic content creators across India.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure signup/login with role-based access (Brand, Influencer, Agency, Admin)
- **Influencer Discovery**: Advanced search and filtering system with AI-powered recommendations
- **Campaign Management**: Complete campaign lifecycle from creation to completion
- **Order Management**: Escrow-based payment system with milestone tracking
- **Real-time Chat**: Built-in messaging system for brand-influencer communication
- **Analytics Dashboard**: Performance tracking and ROI measurement
- **Payment Integration**: Support for Razorpay and other payment gateways

### User Roles
- **Brands/Agencies**: Create campaigns, discover influencers, manage orders
- **Influencers**: Showcase profiles, receive campaign invites, manage orders
- **Admins**: Platform moderation, user verification, financial oversight

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **State Management**: React Context API
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **UI Components**: Headless UI, Heroicons
- **Notifications**: React Hot Toast
- **Animations**: Framer Motion
- **HTTP Client**: Axios

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── auth/              # Authentication pages
│   ├── campaigns/         # Campaign management
│   ├── discover/          # Influencer discovery
│   ├── dashboard/         # User dashboard
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   └── layout/           # Layout components
├── contexts/              # React contexts
├── lib/                   # Utility libraries
├── types/                 # TypeScript type definitions
└── styles/                # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd influ-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your configuration:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:3000/api/v1` |

### API Integration

The platform is designed to work with the Influ Backend API. Ensure your backend is running and accessible at the configured URL.

## 📱 Key Pages & Features

### 1. Landing Page (`/`)
- Hero section with call-to-action
- Feature highlights
- Platform statistics
- User testimonials

### 2. Authentication (`/auth/*`)
- **Login**: Email/password authentication with social login options
- **Signup**: Role selection with comprehensive form validation
- **Password Reset**: Secure password recovery flow

### 3. Dashboard (`/dashboard`)
- **Brand Dashboard**: Campaign overview, spending analytics, recent activity
- **Influencer Dashboard**: Earnings summary, active orders, performance metrics
- **Admin Dashboard**: Platform KPIs, user management, financial reports

### 4. Influencer Discovery (`/discover`)
- Advanced search with multiple filters
- Category-based browsing
- Location and platform filtering
- Engagement rate and follower range filters

### 5. Campaign Management (`/campaigns/*`)
- **Campaign Creation**: Multi-step wizard with validation
- **Campaign Listing**: Search, filter, and manage campaigns
- **Campaign Details**: View proposals, manage orders, track progress

### 6. Profile Management
- **User Profiles**: Editable profiles with KYC verification
- **Influencer Profiles**: Social media integration, portfolio showcase
- **Brand Profiles**: Company information, campaign history

## 🎨 Design System

### Color Palette
- **Primary**: Purple (`#9333EA`) to Pink (`#EC4899`) gradient
- **Secondary**: Blue (`#3B82F6`), Green (`#10B981`)
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold weights for hierarchy
- **Body**: Regular weight for readability

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Clean inputs with focus states
- **Navigation**: Responsive header with mobile menu

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Adapted layouts for medium screens
- **Mobile**: Touch-friendly interfaces with mobile-first design

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access Control**: User permissions based on roles
- **Form Validation**: Client and server-side validation
- **Secure API Calls**: HTTPS-only communication
- **Input Sanitization**: Protection against XSS attacks

## 🚀 Performance Optimization

- **Next.js App Router**: Latest routing system for better performance
- **Image Optimization**: Automatic image optimization and lazy loading
- **Code Splitting**: Automatic code splitting for better load times
- **SEO Optimization**: Meta tags and structured data
- **Caching**: Efficient caching strategies

## 🧪 Testing

### Running Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:coverage
```

## 📦 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm run deploy
```

### Environment Setup for Production
Ensure all environment variables are properly configured in your production environment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- **Documentation**: Check the `/docs` folder
- **Issues**: Create an issue on GitHub
- **Email**: support@influ.com

## 🔮 Roadmap

### Phase 2 (Next 6 months)
- AI-powered influencer matching
- Advanced analytics and reporting
- Multi-language support
- Mobile app development

### Phase 3 (12+ months)
- Social media integration
- Automated campaign optimization
- Enterprise features
- White-label solutions

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the beautiful icon set
- **Open Source Community** for various libraries and tools

---

Built with ❤️ by the Influ Team
