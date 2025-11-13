![PulseWave](./public/project-preview.png)

# PulseWave - Social Growth Studio

PulseWave is Deepak's reimagined full-stack social media growth studio designed to help creators and brands experiment, analyze, and scale their Instagram presence. The project combines a React + Vite front end with an Express/Airtable integration for lightweight persistence.

## ✨ Highlights
- Conversion-focused landing experience with pricing, FAQ, and blog routes
- Airtable-backed user onboarding, profile updates, and account deletion
- Contact workflow protected by Google reCAPTCHA
- Modular React Router architecture with reusable UI components

## 🚀 Getting Started
```bash
git clone <your-repo-url>
cd edgy
npm install
```

Create a `.env` file for the API server (`api/.env`) and populate it with:
```
PORT=4000
AIRTABLE_API_KEY=your-key
AIRTABLE_BASE_ID=your-base
AIRTABLE_TABLE_NAME=users
```

For the client, add a `.env` file at the project root:
```
VITE_AIRTABLE_SERVER_URL=http://localhost:4000/api/airtable
VITE_RECAPTCHA_KEY=your-recaptcha-site-key
```

Run the development experience in parallel terminals:
```bash
# API
npm run server

# Client
npm run dev
```

## 🧰 Stack
- React 18 + Vite
- Express + Airtable SDK
- Tailwind Utility CSS
- Moment.js, UUID, Google reCAPTCHA

## 🙌 Credits
Originally inspired by community work and now restyled and maintained as PulseWave by Deepak Polasi Sai. Issues, suggestions, and forks are welcome.
