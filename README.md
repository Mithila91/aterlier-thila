# Atelier Thila

Sculptural jewelry e-commerce platform. Where elegance meets mysticism.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com)
- **E-commerce:** [Shopify Storefront API](https://shopify.dev/docs/api/storefront)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs)
- **Animations:** [Framer Motion](https://www.framer.com/motion)
- **Icons:** [Lucide React](https://lucide.dev)

## Features

- 🛍️ Full e-commerce functionality (products, collections, cart)
- 🎨 Brand-aligned design system with custom typography
- ♿ Accessible components (ARIA labels, keyboard navigation, focus states)
- 📱 Fully responsive design
- ⚡ Server-side rendering with ISR (Incremental Static Regeneration)
- 🔍 SEO optimized with Open Graph metadata
- 🛒 Persistent cart with Shopify checkout integration

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── collections/       # Collection pages
│   ├── products/          # Product listing & detail pages
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles & CSS variables
├── components/            # React components
│   ├── cart/              # Cart drawer
│   ├── layout/            # Header, Footer
│   ├── product/           # ProductCard, ProductGallery
│   └── ui/                # Button, Logo, NewsletterForm
└── lib/
    ├── shopify/           # Shopify API integration
    │   ├── api.ts         # API functions
    │   ├── queries.ts     # GraphQL queries
    │   └── types.ts       # TypeScript types
    └── store/             # Zustand stores
        └── cart.ts        # Cart state management
```

## Getting Started

### Prerequisites

- Node.js 18+
- A Shopify store with Storefront API access

### Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Shopify Storefront API
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-access-token
```

To get your Storefront API credentials:
1. Go to Shopify Admin → Settings → Apps and sales channels
2. Click "Develop apps" → Create an app
3. Configure Storefront API scopes (products, collections, checkouts)
4. Install the app and copy the Storefront access token

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Brand Guidelines

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Soft Black | `#0C0C0C` | Backgrounds, hero sections, footer |
| Charcoal | `#1A1A1A` | Sections, cards, UI layers |
| Warm Off-White | `#e6ddd3` | Text on dark, light sections |
| Soft Sand | `#cfc6bc` | Borders, dividers, secondary text |
| Muted Gold | `#c2a15a` | CTAs, icons, highlights |
| Soft Silver | `#a9a9a9` | Secondary icons, markers |

### Typography

- **Headings:** Libre Baskerville (serif)
- **Body:** Inter (sans-serif)

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/atelier-thila)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Self-hosted with Node.js

## License

Private - All rights reserved © Atelier Thila
