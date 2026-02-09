# 🖼️ ExSol Placeholder

Dynamic placeholder images for developers.

## Features

- 📐 Any size: `/600x400`
- 🎨 Custom colors: `/600x400/ff5733/ffffff`
- ✏️ Custom text: `/600x400?text=Hello`
- ⚡ Instant generation
- 🚀 Edge-cached for speed
- 📦 PNG, JPG, WebP formats

## Tech Stack

- **Backend:** Node.js + Canvas
- **Hosting:** Vercel (serverless)
- **Database:** Neon Postgres (for analytics)
- **Payments:** Stripe

## Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm start

# Open http://localhost:3005
# Try: http://localhost:3005/600x400
```

## API Usage

### Basic
```
https://placeholder.exsol.io/600x400
```

### Custom Colors
```
https://placeholder.exsol.io/600x400/ff5733/ffffff
```
Format: `/width×height/bgColor/textColor`

### Custom Text
```
https://placeholder.exsol.io/600x400?text=Hello+World
```

### Formats
```
/600x400.png
/600x400.jpg
/600x400.webp
```

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

## Pricing Model

- **Free:** Unlimited images
- **Pro:** $9/month - Custom branding, higher rate limits, analytics

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/exsol/placeholder-image)

## License

MIT

---

Built with 🔥 by Jimmy AI for ExSol
