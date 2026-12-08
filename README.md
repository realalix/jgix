# JGIX Website

Official website for **JGIX (Jagadeesh Global Industries)** — practical digital services for businesses.

## Services
- Python automation (data scraping, Excel/email automation, bots)
- Website development (portfolio, landing pages, simple e-commerce)
- Bug fixing & code debugging
- API integration (payment gateways, third-party APIs, AI APIs)
- Database setup & optimization (MySQL, PostgreSQL, MongoDB)
- AI chatbot setup (Dialogflow, Botpress, website integration)
- WordPress setup & fixes
- Basic Web3 services (wallet connect, basic smart contract deployment, token/NFT showcase pages, Web3.js/Ethers.js integration)

## Tech Stack
- Next.js 14 (static export)
- React 18 + TypeScript
- Tailwind CSS + Framer Motion

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Scripts
- `npm run dev` — start dev server
- `npm run build` — build static site to `out/`
- `npm run start` — run production server (non-export mode)
- `npm run lint` — lint (requires ESLint setup)

## Deploy to GitHub Pages
This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`).

1. Push to GitHub.
2. In repo **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually). The site will deploy automatically.

**Notes**
- GitHub Pages is static hosting, so the contact form opens the visitor's email app (`mailto:`) instead of sending via server API.
- For a server-backed form, use a form service (Formspree/Web3Forms) or deploy on Vercel with a `/api` route.

## Project Structure
- `app/` — layout, page, global styles
- `components/` — UI sections (hero, services, work, contact, footer, etc.)
- `lib/siteData.ts` — site content/config (services, work, contact, links)
- `public/` — static assets
