import type { ProjectCategory } from '@/lib/constants'

export type PackageTier = 'starter' | 'business' | 'enterprise'

export interface ServicePackage {
  id: string
  name: string
  tier: PackageTier
  tagline: string
  priceUsd: number
  priceNgn: number
  deliveryDays: number
  revisions: number | 'Unlimited'
  features: string[]
  popular?: boolean
}

export interface AgencyServiceOffering {
  category: ProjectCategory
  title: string
  headline: string
  shortDesc: string
  badge: string
  deliveryTimeRange: string
  packages: Record<PackageTier, ServicePackage>
}

export const AGENCY_SERVICES: AgencyServiceOffering[] = [
  {
    category: 'custom',
    title: 'Custom Business Websites & Web Apps',
    headline: 'Fast websites built from scratch to bring you more calls, bookings, and customers.',
    shortDesc: 'Tailored for salons, restaurants, clinics, schools, and growing businesses.',
    badge: 'Custom Websites',
    deliveryTimeRange: '5 - 21 business days',
    packages: {
      starter: {
        id: 'custom-starter',
        name: 'Landing Page',
        tier: 'starter',
        tagline: 'One clear page built to turn visitors into calls, bookings, or WhatsApp messages.',
        priceUsd: 150,
        priceNgn: 225000,
        deliveryDays: 5,
        revisions: 2,
        features: [
          'Custom design built for your business',
          'Looks sharp on phones, tablets, and desktops',
          'Loads fast even on slower mobile data',
          'Contact form + WhatsApp click-to-chat button',
          'Google search basics (titles, descriptions, map link)',
          'Live launch & domain connection included',
        ],
      },
      business: {
        id: 'custom-business',
        name: 'Business Website',
        tier: 'business',
        tagline: 'Complete multi-page website you can easily update yourself as your business grows.',
        priceUsd: 450,
        priceNgn: 675000,
        deliveryDays: 14,
        revisions: 4,
        popular: true,
        features: [
          'Up to 8 custom pages (Services, About, Menu/Catalog, Contact)',
          'Easy editor so you can update text, prices, and photos',
          'Booking or quote request forms with email alerts',
          'Built to show up on Google search',
          'Works in multiple currencies if you sell abroad',
          '30 days of free post-launch support',
        ],
      },
      enterprise: {
        id: 'custom-enterprise',
        name: 'Full Web App',
        tier: 'enterprise',
        tagline: 'Custom web application with customer accounts, online payments, and staff tools.',
        priceUsd: 950,
        priceNgn: 1425000,
        deliveryDays: 21,
        revisions: 6,
        features: [
          'Full custom web app & customer portal',
          'Secure customer & staff login accounts',
          'Online payments (cards & bank transfers)',
          'Automatic email confirmations & receipts',
          'Admin dashboard to manage bookings or orders',
          'You own 100% of the code, domain, and accounts',
          '60 days of priority post-launch support',
        ],
      },
    },
  },
  {
    category: 'ecommerce',
    title: 'Online Stores & Payments',
    headline: 'Online shops built so customers can browse on their phones and pay without friction.',
    shortDesc: 'Product catalog, card & transfer checkout, order tracking, and automatic customer receipts.',
    badge: 'Online Stores',
    deliveryTimeRange: '7 - 21 business days',
    packages: {
      starter: {
        id: 'ecommerce-starter',
        name: 'Starter Store',
        tier: 'starter',
        tagline: 'Clean online shop for up to 15 products with card and transfer checkout.',
        priceUsd: 250,
        priceNgn: 375000,
        deliveryDays: 7,
        revisions: 2,
        features: [
          'Up to 15 products set up for you',
          'Card & bank-transfer checkout',
          'Smooth mobile shopping cart & checkout',
          'Automatic order confirmation emails to customers',
          'Instant new-order alerts to your inbox',
        ],
      },
      business: {
        id: 'ecommerce-business',
        name: 'Growth Store',
        tier: 'business',
        tagline: 'Full online store with categories, discount codes, and stock alerts.',
        priceUsd: 450,
        priceNgn: 675000,
        deliveryDays: 14,
        revisions: 4,
        popular: true,
        features: [
          'Up to 60 products organized by category',
          'Accept payments in NGN, USD, GBP, and EUR',
          'Automatic currency display by visitor country',
          'Promo & discount codes for sales',
          'Customer order history & status updates',
          'Stock management & low-stock alerts',
        ],
      },
      enterprise: {
        id: 'ecommerce-enterprise',
        name: 'Full Commerce Platform',
        tier: 'enterprise',
        tagline: 'Custom high-volume storefront with subscriptions, shipping rules, and wholesale tiers.',
        priceUsd: 650,
        priceNgn: 975000,
        deliveryDays: 21,
        revisions: 6,
        features: [
          'Unlimited catalog categories & faceted filters',
          'Subscription billing & recurring payments',
          'Verified webhook ledger & audit reconciliation',
          'Custom shipping rate matrix by region',
          'B2B pricing tier support',
          'API syncing with external inventory tools',
        ],
      },
    },
  },
  {
    category: 'wordpress',
    title: 'WordPress Websites',
    headline: 'Clean, fast WordPress websites you can edit yourself without breaking the layout.',
    shortDesc: 'Easy page editing, Google search setup, security hardening, and zero bloated plugins.',
    badge: 'Easy Editing',
    deliveryTimeRange: '5 - 18 business days',
    packages: {
      starter: {
        id: 'wordpress-starter',
        name: 'Starter WordPress Site',
        tier: 'starter',
        tagline: 'Clean blog or small business site you can update yourself in minutes.',
        priceUsd: 150,
        priceNgn: 225000,
        deliveryDays: 5,
        revisions: 2,
        features: [
          'Custom lightweight WordPress design',
          'Home, blog, and article pages included',
          'Simple fields to update text and photos',
          'Google search basics & sitemap setup',
          'Spam & security protection',
          'Speed optimization for mobile visitors',
        ],
      },
      business: {
        id: 'wordpress-business',
        name: 'Business WordPress Site',
        tier: 'business',
        tagline: 'Complete business website with services, portfolio, and quote request forms.',
        priceUsd: 350,
        priceNgn: 525000,
        deliveryDays: 10,
        revisions: 4,
        popular: true,
        features: [
          'Up to 7 custom designed pages',
          'Easy sections for Services, Team & Work',
          'Quote & contact forms with email alerts',
          'Fast loading on mobile & desktop',
          'Multi-language ready if needed',
          'Short walkthrough video showing how to edit',
        ],
      },
      enterprise: {
        id: 'wordpress-enterprise',
        name: 'High-Traffic WordPress & Shop',
        tier: 'enterprise',
        tagline: 'Busy publication or WooCommerce store built to stay fast under heavy traffic.',
        priceUsd: 600,
        priceNgn: 900000,
        deliveryDays: 18,
        revisions: 6,
        features: [
          'WooCommerce store or multi-author blog setup',
          'Fast page caching for high traffic',
          'Safe test copy for updates before going live',
          'Staff login roles & permissions',
          'Custom booking or payment connections',
          '60 days of post-launch support',
        ],
      },
    },
  },
  {
    category: 'wix',
    title: 'Wix Studio & Rapid Launch Sites',
    headline: 'Precision visual layouts built on Wix Studio for brands requiring rapid turnaround and visual editing.',
    shortDesc: 'Fluid breakpoint responsiveness, custom interactions, CMS collections, and clean client handover.',
    badge: 'Rapid Delivery',
    deliveryTimeRange: '5 - 14 business days',
    packages: {
      starter: {
        id: 'wix-starter',
        name: 'Rapid One-Pager',
        tier: 'starter',
        tagline: 'Focused visual landing page launched within 5 business days.',
        priceUsd: 150,
        priceNgn: 225000,
        deliveryDays: 5,
        revisions: 2,
        features: [
          'Custom Wix Studio responsive layout',
          'Desktop, tablet, and mobile fluid breakpoints',
          'Contact & lead capture form with email alerts',
          'Domain connection & SSL configuration',
          'On-page SEO metadata setup',
        ],
      },
      business: {
        id: 'wix-business',
        name: 'Full Studio Presence',
        tier: 'business',
        tagline: 'Multi-page branded site with CMS dynamic lists for portfolios, menus, or services.',
        priceUsd: 300,
        priceNgn: 450000,
        deliveryDays: 10,
        revisions: 4,
        popular: true,
        features: [
          '5-page custom Wix Studio structure',
          'CMS dynamic collections (Projects, Blog, FAQ)',
          'Custom scroll motion & hover interactions',
          'Wix Bookings or Event calendar integration',
          'Visual editor handover with video walkthrough',
        ],
      },
      enterprise: {
        id: 'wix-enterprise',
        name: 'Wix Velo Custom App',
        tier: 'enterprise',
        tagline: 'Wix Studio site enhanced with Velo JavaScript logic, custom forms, and member areas.',
        priceUsd: 500,
        priceNgn: 750000,
        deliveryDays: 14,
        revisions: 6,
        features: [
          'Velo JavaScript custom logic & calculations',
          'Private member dashboard / portal area',
          'Custom database queries & external API integrations',
          'Multi-currency payment setup',
          '45-day post-launch support window',
        ],
      },
    },
  },
]

export function getServiceByCategory(category: ProjectCategory) {
  return AGENCY_SERVICES.find((s) => s.category === category)
}
