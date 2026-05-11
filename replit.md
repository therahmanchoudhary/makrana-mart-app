# Makrana Mart

India's premier B2B marble marketplace mobile app — connecting marble manufacturers, suppliers, and buyers across the stone industry.

## Run & Operate

- Mobile app workflow: `artifacts/mobile: expo` — Expo dev server
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- Required env: `DATABASE_URL` — Postgres connection string (API server)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Mobile: Expo (React Native) with Expo Router (file-based routing)
- UI: React Native StyleSheet, @expo/vector-icons (Feather)
- State: React Context + AsyncStorage for persistence
- Fonts: Inter (400/500/600/700) via @expo-google-fonts/inter
- API (scaffold): Express 5 + Drizzle ORM + PostgreSQL

## Where things live

- `artifacts/mobile/` — Expo mobile app
  - `app/_layout.tsx` — Root layout with AuthProvider, DataProvider, QueryClientProvider
  - `app/(tabs)/` — Tab screens: Home, Browse, RFQ, Inquiries, Profile
  - `app/product/[id].tsx` — Product detail with inquiry flow
  - `app/supplier/[id].tsx` — Supplier profile page
  - `app/auth/login.tsx` / `app/auth/register.tsx` — Auth screens
  - `app/chat/` — In-app messaging (list + conversation)
  - `context/AuthContext.tsx` — Auth state (login/register/logout) with AsyncStorage
  - `context/DataContext.tsx` — Products, suppliers, categories, RFQs, inquiries, chat
  - `components/` — ProductCard, SupplierCard, SearchBar, InquiryModal
  - `constants/colors.ts` — Navy + gold marble premium theme
- `lib/api-spec/openapi.yaml` — API contract
- `artifacts/api-server/` — Express backend scaffold

## Architecture decisions

- Frontend-only first build using AsyncStorage for all persistence (no backend needed for MVP)
- Rich mock data for 8 product categories, 4 verified suppliers, 8 products, 4 RFQs
- InquiryModal pattern: reusable across product detail and supplier profile
- Deep navy (#1A1A2E) + gold (#C9A84C) palette inspired by premium marble industry aesthetics
- 5-tab navigation: Home → Browse → RFQ → Inquiries → Profile

## Product

- **Home**: Hero banner, category grid, trending products, featured suppliers, RFQ CTA, WhatsApp button
- **Browse**: Search + filter by category, sort by price/rating, verified sellers filter
- **RFQ**: Post bulk requirements, browse open RFQs from buyers, send quotes
- **Inquiries**: Track inquiry status (New → Responded → Negotiating → Closed)
- **Profile**: Auth (buyer/seller roles), membership plans, seller tools
- **Product Detail**: Full specs, WhatsApp/Call/Inquiry CTAs, related products
- **Supplier Profile**: Business details, stats, product listing, WhatsApp inquiry
- **Chat**: Conversation list with unread badges, real-time-style messaging UI

## User preferences

- Premium B2B marble marketplace focused on Makrana, Rajasthan stone industry
- Mobile-first, production-ready design

## Gotchas

- Demo login: buyer@demo.com or seller@demo.com (any password)
- AsyncStorage key prefix: `@makrana_`
- Web preview uses 67px top padding and 34px bottom padding (web-only insets)
- Expo workflow hot-reloads code changes; only restart for dependency changes

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See the `expo` skill for Expo-specific patterns and guidelines
