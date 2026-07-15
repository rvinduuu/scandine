# ScanDine — Frontend Architecture Plan

This directory is reserved for the ScanDine customer-facing and merchant-facing client applications. This document outlines recommendations, stack choices, and directory configurations for when you are ready to implement the frontend.

---

## 1. Recommended Tech Stack

For a robust, scalable, and high-performance frontend, we recommend the following stack:

*   **Build Tool**: **Vite** (provides fast hot-module replacement and optimized builds)
*   **Framework**: **React** (component-based architecture suitable for both customer menu and merchant dashboard)
*   **Language**: **TypeScript** (ensures type safety, especially when sharing/mapping types from backend API DTOs)
*   **Styling**: **Tailwind CSS** or **Vanilla CSS variables** with clean HSL colors (for sleek, custom theme capabilities)
*   **Routing**: **React Router** (client-side routing)
*   **State Management & API Fetching**:
    *   **TanStack Query (React Query)**: Perfect for caching API responses, polling for live orders, and managing mutations (like updating order status).
    *   **Zustand**: Lightweight, simple state management for cart state, theme state, or local user session state.

---

## 2. Recommended Directory Structure

To keep the dashboard and customer menu clean, you can implement them either as subfolders or as a clean separation in a single SPA:

```
scandine-frontend/
├── public/                 # Static assets (favicons, manifest)
├── src/
│   ├── assets/             # Images, global styles
│   ├── components/         # Reusable global components (Buttons, Modals, Inputs)
│   ├── features/
│   │   ├── customer-menu/  # Customer menu view (QR scanned -> landing, item modal, cart, checkout)
│   │   ├── dashboard/      # Merchant admin (menu CRUD, order tracking, QR generation)
│   │   └── auth/           # Login & registration forms
│   ├── hooks/              # Custom React hooks (useAuth, useCart)
│   ├── services/           # Axios or Fetch wrapper configuration pointing to `/api/v1`
│   ├── store/              # Zustand stores (cartStore, authStore)
│   ├── types/              # TypeScript interface declarations
│   ├── App.tsx             # Root router and providers
│   └── main.tsx            # App entrypoint
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 3. UI/UX Design & Aesthetic Guidelines

ScanDine is a premium SaaS product. The frontend should feel modern, lightweight, and responsive.

### Customer Menu (Mobile-First)
*   **Mobile-First Design**: 99% of customers scan the QR code on their phone. The menu must be optimized for mobile screens.
*   **Smooth Micro-Animations**: Use subtle transitions when opening item details, adding items to the cart, or toggling categories.
*   **Quick Actions**: Add floating checkout buttons and instant increment/decrement controls directly on cards.
*   **Vibrant Food Visuals**: High-resolution image placeholders, HSL tailored color accents (e.g., warm orange/amber for appetizing tones), and glassmorphism cards.

### Merchant Dashboard (Desktop-Optimized)
*   **Clean Sidebar & Navigation**: Easy switching between "Live Orders", "Menu Management", "Table List", and "Billing".
*   **Live Order Tracker**: Real-time notifications and status updates for orders. Consider setting up WebSocket integrations (NestJS Gateways) or React Query polling.
*   **QR Code Exporter**: Clean printable layouts for QR codes, showing table labels clearly.

---

## 4. Scaffold commands

When you are ready to bootstrap the project, run this inside the `scandine` directory:

```bash
# 1. Initialize Vite project
npx -y create-vite@latest scandine-frontend --template react-ts

# 2. Navigate to directory
cd scandine-frontend

# 3. Install core UI & Fetching packages
npm install axios @tanstack/react-query lucide-react zustand react-router-dom
```
