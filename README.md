# ROAYA — Real Estate CRM & Sales Platform

A modern, bilingual (English / العربية) real estate management dashboard for property developers and brokerage teams. Built with React, Vite, Tailwind CSS, and Recharts.

**Live demo:** https://YOUR_USERNAME.github.io/roaya/

![ROAYA Dashboard](docs/screenshot-dashboard.png)

## Features

- **Dashboard** — KPI cards, monthly sales trend, unit status breakdown, and agent performance charts
- **Properties** — searchable / filterable inventory with grid cards and a detailed unit view
- **Leads Pipeline (CRM)** — Kanban board tracking leads from inquiry to closing
- **Clients** — contact directory with interest and stage tracking
- **Sales Team** — agent targets, achievement, and conversion rates
- **Sales & Contracts** — deals table with contract status
- **Bilingual UI** — full English / Arabic support with automatic RTL layout switching
- **Dark mode** — one-click light / dark theme
- **Responsive** — works on desktop, tablet, and mobile

## Tech Stack

| Layer     | Tool                                    |
| --------- | --------------------------------------- |
| Framework | [React 18](https://react.dev)           |
| Bundler   | [Vite](https://vitejs.dev)              |
| Styling   | [Tailwind CSS](https://tailwindcss.com) |
| Charts    | [Recharts](https://recharts.org)        |
| Icons     | [Lucide](https://lucide.dev)            |

## Getting Started

```bash
# clone
git clone https://github.com/YOUR_USERNAME/roaya.git
cd roaya

# install
npm install

# run dev server
npm run dev

# production build
npm run build
```

The dev server runs at `http://localhost:5173`.

> **Note:** the login screen is a UI demo — any email / password signs you in. All data is mocked on the client; the modules are wired for backend integration.

## Project Structure

```
roaya/
├── .github/workflows/deploy.yml   # CI → GitHub Pages
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx                    # application (routes, pages, components)
│   ├── main.jsx                   # entry point
│   └── index.css                  # Tailwind layers
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## Deployment

Every push to `main` triggers the GitHub Actions workflow, which builds the app and deploys it to **GitHub Pages** automatically. To enable it the first time: repo **Settings → Pages → Source → GitHub Actions**.

The relative `base: "./"` in `vite.config.js` means the same build also works on Netlify, Vercel, or any static host.

## Roadmap

- [ ] Backend API integration (properties, leads, auth)
- [ ] Meetings & site-visit calendar
- [ ] Marketing campaign tracking & ROI
- [ ] Exportable PDF reports
- [ ] Role-based access control

## License

[MIT](LICENSE)
