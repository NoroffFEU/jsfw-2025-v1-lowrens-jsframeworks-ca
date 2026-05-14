# Thingify

Welcome to Thingify! :D

This is my JavaScript Frameworks course assignment and my first proper try at building a shop with Next.js, TypeScript and Tailwind CSS — so be gentle with me :D

Thingify is a small online shop with a warm editorial style. The app fetches products from the Noroff API, lets users search, sort, view product details, add items to a cart and complete a simple checkout flow.

## Features

- Product list from the Noroff Online Shop API
- Product detail pages
- Search and sorting
- Shopping cart with localStorage
- Quantity controls and total price
- Checkout success page
- Contact form with validation
- Responsive design
- Basic tests with Vitest and React Testing Library

## Tech stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Vitest
- React Testing Library

## Getting started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and add:

```env
NEXT_PUBLIC_SITE_NAME=Thingify
NOROFF_API_BASE_URL=https://v2.api.noroff.dev
NOROFF_API_KEY=your-api-key-here
NOROFF_BEARER_TOKEN=your-bearer-token-here
```

Then start the project:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Commands

```bash
npm run dev
npm run build
npm run lint
npm run test
```

## Environment variables

The real API key and bearer token should stay in `.env.local`.

Do not commit `.env.local`.

Use `.env.example` as the template.

## Deployment

The project is ready to deploy on Vercel.

Before deploying, add the same environment variables in the Vercel project settings.
