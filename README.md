# AIFinTech Admin Portal

<p align="center">
  <strong>A modern fintech administration portal for payment management, order tracking, and financial analytics</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js->=18.0.0-339933?logo=node.js&logoColor=white" alt="Node Version">
  <img src="https://img.shields.io/badge/pnpm->=8.0.0-F69220?logo=pnpm&logoColor=white" alt="pnpm Version">
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
</p>

## Tech Stack

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5-0170FE?logo=antdesign&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?logo=reactrouter&logoColor=white)
![React Query](https://img.shields.io/badge/TanStack%20Query-5-FF4154?logo=reactquery&logoColor=white)
![Styled Components](https://img.shields.io/badge/Styled%20Components-6-DB7093?logo=styledcomponents&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-25-26A69A?logo=i18next&logoColor=white)

---

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Development](#development)
- [Code Style](#code-style)
- [Security Considerations](#security-considerations)
- [Deployment](#deployment)
- [Scaling Considerations](#scaling-considerations)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Core Functionality

- **Payment Configuration** - Manage payment gateways, methods, currencies, and fee structures
- **Order Management** - View order history, order details, status tracking with timeline
- **Refund Processing** - Handle refunds via GPay, PayPal, and cryptocurrency
- **Customer Management** - Customer profiles, order history per customer, purchase analytics
- **Statistical Dashboard** - Revenue analytics and financial reporting
- **Exchange Rate Configuration** - Configure and manage currency exchange rates
- **Token Support** - Manage supported blockchain tokens

### Technical Features

- **Role-Based Access Control (RBAC)** - Admin and Editor role support
- **JWT Authentication** - Secure authentication with automatic token refresh
- **Internationalization (i18n)** - Vietnamese (default) and English language support
- **Responsive Design** - Desktop, tablet, and mobile breakpoint support
- **React Compiler** - Optimized builds using Babel React Compiler plugin

---

## Architecture

```
┌───────────────────────────────────────────────────────────────────────────┐
│                              CLIENT (Browser)                              │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   │
│  │   React 19  │   │  React      │   │   Ant       │   │   Styled    │   │
│  │   + Router  │   │  Query      │   │   Design    │   │   Comps     │   │
│  └──────┬──────┘   └──────┬──────┘   └──────┬──────┘   └──────┬──────┘   │
│         │                 │                 │                 │           │
│         └─────────────────┼─────────────────┼─────────────────┘           │
│                           │                 │                             │
│  ┌────────────────────────┴─────────────────┴────────────────────────┐   │
│  │                         Provider Layer                             │   │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐               │   │
│  │  │ QueryClient  │ │ GlobalContext│ │ BreakPoint   │               │   │
│  │  │  Provider    │ │  Provider    │ │   Context    │               │   │
│  │  └──────────────┘ └──────────────┘ └──────────────┘               │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                                                           │
│  ┌───────────────────────────────────────────────────────────────────┐   │
│  │                      Routing Layer (React Router 7)                │   │
│  │  ┌─────────────────┐    ┌─────────────────┐    ┌───────────────┐  │   │
│  │  │  PublicRoute    │    │ ProtectedRouter │    │   GuardRole   │  │   │
│  │  │  (Login)        │    │ (Auth Check)    │    │   (RBAC)      │  │   │
│  │  └─────────────────┘    └─────────────────┘    └───────────────┘  │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                                                           │
│  ┌───────────────────────────────────────────────────────────────────┐   │
│  │                         API Layer (Axios)                          │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌─────────────┐  │   │
│  │  │ Request    │  │ Response   │  │  Token     │  │  Error      │  │   │
│  │  │ Interceptor│→ │ Interceptor│→ │  Refresh   │→ │  Handler    │  │   │
│  │  └────────────┘  └────────────┘  └────────────┘  └─────────────┘  │   │
│  └───────────────────────────────────────────────────────────────────┘   │
│                                                                           │
└─────────────────────────────────┬─────────────────────────────────────────┘
                                  │ HTTPS
                                  ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                         BACKEND API SERVER                                 │
│                      (api-dev.aifintech.jp/v1)                            │
├───────────────────────────────────────────────────────────────────────────┤
│  /auth      │  /orders    │  /customers   │  /refunds   │  /statistical  │
│  /tokens    │  /payments  │  /exchange    │  /tickets   │  /users        │
└───────────────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  User    │────▶│  Custom  │────▶│  API     │────▶│  React   │
│  Action  │     │  Hook    │     │  Layer   │     │  Query   │
└──────────┘     └──────────┘     └──────────┘     └────┬─────┘
                                                        │
                                                        ▼
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  UI      │◀────│  State   │◀────│  Cache   │◀────│  Server  │
│  Update  │     │  Update  │     │  Update  │     │  Response│
└──────────┘     └──────────┘     └──────────┘     └──────────┘
```

---

## Project Structure

```
src/
├── apis/                    # API service layer
│   ├── api_auth.ts          # Authentication endpoints
│   ├── api_customer.ts      # Customer management
│   ├── api_exchange_rate.ts # Exchange rate configuration
│   ├── api_order.ts         # Order management
│   ├── api_payment_config.ts# Payment configuration
│   ├── api_refund.ts        # Refund processing
│   ├── api_statistical.ts   # Analytics endpoints
│   ├── api_ticket.ts        # Support tickets
│   ├── api_token.ts         # Token management
│   └── url.ts               # API endpoint constants
│
├── assets/                  # Static assets
│   └── images/              # Lottie animations, images
│
├── components/              # Reusable UI components
│   ├── Blockchain/          # Blockchain-specific components
│   ├── Common/              # Shared utility components
│   ├── Modals/              # Modal dialogs
│   ├── Router/              # Route guards and wrappers
│   └── Status/              # Status badge components
│
├── configs/                 # Application configuration
│   ├── axios.ts             # HTTP client with interceptors
│   └── theme.ts             # Ant Design theme customization
│
├── constants/               # Application constants
│   ├── blockchain/          # Chain configurations
│   ├── keys/                # Storage, query, menu keys
│   ├── menu/                # Navigation menu items
│   ├── status/              # Status enumerations
│   └── ...                  # Feature-specific constants
│
├── context/                 # React Context providers
│   ├── break_point_context.tsx  # Responsive breakpoints
│   ├── data_order_context.tsx   # Order data state
│   └── global_context.tsx       # Global UI state
│
├── hooks/                   # Custom React hooks
│   ├── useAuth.ts           # Authentication logic
│   ├── useCustomer.ts       # Customer data management
│   ├── useExchangeRateConfig.ts
│   ├── useModal.ts          # Modal state management
│   ├── useOrder.ts          # Order data management
│   ├── usePaymentConfig.ts  # Payment config management
│   ├── useRefund.ts         # Refund processing
│   ├── useStatistical.ts    # Analytics queries
│   ├── useTicket.ts         # Ticket management
│   └── useToken.ts          # Token management
│
├── i18n/                    # Internationalization
│   └── locales/             # Translation files (en, vi)
│
├── layout/                  # Layout components
│   ├── layout_root.tsx      # Main app layout
│   └── components/          # Header, Sider, Drawer
│
├── pages/                   # Page components
│   ├── 00_ErrorBoundary/    # Error handling
│   ├── 00_Notify/           # Notification pages
│   ├── 01_Login/            # Authentication
│   ├── 03_Payment_Config/   # Payment management
│   ├── 04_Detail_Order/     # Order details
│   ├── 04_History_Order/    # Order history
│   ├── 06_History_Refund/   # Refund history
│   ├── 08_Statistical/      # Analytics dashboard
│   ├── 09_Customers/        # Customer list
│   └── 10_Customer_Detail/  # Customer profile
│
├── routers/                 # Route configuration
│   ├── index.tsx            # Root router setup
│   ├── private_router.tsx   # Protected routes
│   └── public_router.tsx    # Public routes
│
├── types/                   # TypeScript definitions
│   ├── auth.ts              # Auth types
│   ├── common.ts            # Shared types
│   ├── customer.ts          # Customer types
│   ├── order.ts             # Order types
│   ├── payment_config.ts    # Payment types
│   ├── refund.ts            # Refund types
│   └── ...                  # Feature-specific types
│
├── utils/                   # Utility functions
│   ├── blockchain.ts        # Chain helpers
│   ├── helper.ts            # General helpers
│   ├── setCookie.ts         # Token encryption/storage
│   └── useDebounce.ts       # Debounce hook
│
├── App.tsx                  # Root component
├── main.tsx                 # Application entry point
├── provider.tsx             # Provider composition
└── index.css                # Global styles
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0 (recommended) or npm/yarn

### Installation

```bash
# Clone the repository
git clone <repository_url>
cd portal-ai-fintech

# Install dependencies
pnpm install
```

---

## Environment Variables

Copy the example environment file and configure your variables:

```bash
cp .env.example .env
```

| Variable          | Description                      | Required |
| ----------------- | -------------------------------- | -------- |
| `VITE_BASE_URL`   | Backend API base URL             | Yes      |
| `VITE_CRYPTO_KEY` | Encryption key for token storage | Yes      |

**Example `.env`:**

```env
VITE_BASE_URL=https://api-dev.aifintech.jp
VITE_CRYPTO_KEY=your-secure-encryption-key
```

> **Security Note:** Never commit `.env` files to version control. The `VITE_CRYPTO_KEY` should be a strong, randomly generated string.

---

## Development

### Start Development Server

```bash
pnpm dev
```

The application will be available at **http://localhost:5173**

### Available Scripts

| Script         | Description                         |
| -------------- | ----------------------------------- |
| `pnpm dev`     | Start development server with HMR   |
| `pnpm build`   | Type-check and build for production |
| `pnpm lint`    | Run ESLint on all files             |
| `pnpm preview` | Preview production build locally    |

### Development Proxy

The Vite dev server proxies `/v1/*` requests to the backend API:

```typescript
// vite.config.ts
proxy: {
  '/v1': {
    target: process.env.VITE_BASE_URL,
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/v1/, '')
  }
}
```

---

## Code Style

This project enforces consistent code style using **ESLint** and **Prettier**.

### Prettier Configuration

```json
{
  "arrowParens": "always",
  "semi": false,
  "trailingComma": "none",
  "tabWidth": 2,
  "endOfLine": "auto",
  "useTabs": false,
  "singleQuote": true,
  "printWidth": 120,
  "jsxSingleQuote": true
}
```

### ESLint Rules

- TypeScript strict mode enabled
- React Hooks rules enforced
- React Refresh compatibility
- Prettier integration for formatting warnings

### Component File Structure

Follow this standardized structure for components:

```tsx
//node_modules
import { ... } from 'library'
//components
import { ... } from '@/components'
//hooks
import { ... } from '@/hooks'
//utils
import { ... } from '@/utils'
//contexts
import { ... } from '@/context'
//constants
import { ... } from '@/constants'
//styles
import { ... } from './styled'

const MyComponent = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------
  return <div>...</div>
}

export default MyComponent
```

### Import Aliases

Use the `@/` alias for src imports:

```typescript
import { useAuth } from '@/hooks'
import { API_URL } from '@/apis'
```

---

## Security Considerations

### Authentication

- **JWT Tokens**: Access tokens are stored encrypted in cookies using AES encryption
- **Automatic Token Refresh**: The Axios interceptor handles 401 responses and refreshes tokens automatically
- **Token Encryption**: All sensitive data (access token, role) is encrypted before storage using CryptoJS AES

```typescript
// Token storage with encryption
const encryptedData = CryptoJS.AES.encrypt(accessToken, CRYPTO_KEY).toString()
Cookies.set(KEY_LOCAL.ACCESS_TOKEN, encryptedData)
```

### Authorization

- **Role-Based Access Control (RBAC)**: Routes are protected by role guards
- **Encrypted Role Storage**: User roles are encrypted in localStorage
- **Route Guards**: `ProtectedRouter` and `GuardRole` components enforce access control

### API Security

- **CORS**: Configured via Vercel rewrites for production
- **Request Timeout**: 60-second timeout to prevent hanging requests
- **Credentials**: Requests include credentials for cookie-based authentication

### Recommendations

1. **Use HTTPS** in all environments
2. **Rotate CRYPTO_KEY** periodically
3. **Implement CSP headers** in production
4. **Enable Rate Limiting** on the backend
5. **Audit dependencies** regularly with `pnpm audit`

---

## Deployment

### Production Build

```bash
pnpm build
```

The build output will be in the `dist/` folder.

### Deploy to Vercel (Recommended)

1. Push code to GitHub/GitLab
2. Import project in [Vercel](https://vercel.com)
3. Configure environment variables:
   - `VITE_BASE_URL`
   - `VITE_CRYPTO_KEY`
4. Deploy

**Vercel Configuration (`vercel.json`):**

```json
{
  "rewrites": [
    {
      "source": "/v1/:match*",
      "destination": "https://api-dev.aifintech.jp/v1/:match*"
    },
    {
      "source": "/:match*",
      "destination": "/"
    }
  ]
}
```

### Deploy to AWS Amplify

1. Push code to repository
2. Create new app in [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
3. Connect repository and configure build settings

**Example `amplify.yml`:**

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - corepack enable
        - pnpm install
    build:
      commands:
        - pnpm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**
      - .pnpm-store/**
```

### Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CDN / Edge Network                    │
│               (Vercel Edge / CloudFront)                │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│              Static Asset Hosting                        │
│           (dist/ folder contents)                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │  index.html │  │  assets/*   │  │  favicon    │     │
│  └─────────────┘  └─────────────┘  └─────────────┘     │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│               API Proxy / Rewrite Rules                  │
│            /v1/* → api-dev.aifintech.jp/v1/*            │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   Backend API Server                     │
└─────────────────────────────────────────────────────────┘
```

---

## Scaling Considerations

### Frontend Scaling

1. **Code Splitting**
   - React Router lazy loading for route-based splitting
   - Dynamic imports for heavy components

2. **Caching Strategy**
   - React Query provides automatic caching with `refetchOnWindowFocus`
   - Consider implementing service workers for offline support

3. **Bundle Optimization**
   - Vite automatic tree-shaking
   - React Compiler for optimized re-renders
   - Consider analyzing bundle with `vite-bundle-analyzer`

4. **CDN Configuration**
   - Static assets served from edge locations
   - Long cache headers for hashed assets

### Performance Recommendations

| Area          | Current              | Recommended                        |
| ------------- | -------------------- | ---------------------------------- |
| Query Caching | Window focus refetch | Stale-while-revalidate pattern     |
| Images        | Direct loading       | Lazy loading with placeholder      |
| Bundle Size   | Single bundle        | Route-based code splitting         |
| State         | Context API          | Consider Zustand for complex state |

### Backend Scaling (Considerations for Full-Stack)

- Implement API response pagination (currently supported)
- Add request debouncing for search inputs (implemented via `useDebounce`)
- Consider WebSocket for real-time order updates

---

## Future Improvements

### High Priority

- [ ] **Unit & Integration Tests** - Add Jest/Vitest with React Testing Library
- [ ] **E2E Tests** - Implement Playwright or Cypress tests
- [ ] **CI/CD Pipeline** - GitHub Actions for automated testing and deployment
- [ ] **Error Tracking** - Integrate Sentry or similar service

### Medium Priority

- [ ] **Dark Mode** - Theme toggle infrastructure exists (`isLight` state)
- [ ] **PWA Support** - Service worker for offline capability
- [ ] **Analytics** - User behavior tracking
- [ ] **Export Features** - CSV/Excel export for reports

### Low Priority

- [ ] **Accessibility Audit** - WCAG 2.1 compliance
- [ ] **Performance Monitoring** - Core Web Vitals tracking
- [ ] **Documentation** - Component Storybook
- [ ] **API Mocking** - MSW for development and testing

---

## Contributing

We welcome contributions! Please follow these guidelines:

### Branch Naming

```
feature/  - New features
fix/      - Bug fixes
refactor/ - Code refactoring
docs/     - Documentation updates
test/     - Test additions
```

### Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting (no code change)
- `refactor` - Code restructuring
- `test` - Tests
- `chore` - Maintenance

**Examples:**

```bash
feat(auth): add token refresh mechanism
fix(order): resolve pagination issue
docs(readme): update deployment section
```

### Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes following the commit convention
4. Push to your branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Review Checklist

- [ ] Code follows project style guidelines
- [ ] Types are properly defined
- [ ] No console logs in production code
- [ ] API errors are handled gracefully
- [ ] Component follows file structure template
- [ ] Translations added for new user-facing text

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- [React](https://react.dev/) - UI Library
- [Vite](https://vite.dev/) - Build Tool
- [Ant Design](https://ant.design/) - UI Component Library
- [TanStack Query](https://tanstack.com/query) - Data Fetching
- [React Router](https://reactrouter.com/) - Routing

---

<p align="center">
  Made with care by the AIFinTech Team
</p>
