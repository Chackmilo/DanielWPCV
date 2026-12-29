# Daniel Pardo — React Portfolio & AI Backend

**Live Site:** [danielwpcv.vercel.app](https://danielwpcv.vercel.app)

The core codebase for Daniel Pardo's professional executive portfolio, featuring a modern React frontend and a Python serverless AI assistant backend.

---

## 🌟 Tech Stack

- **Frontend:** React 19, Vite 7, Tailwind CSS v4, Framer Motion
- **AI Backend:** Python 3.12 / FastAPI (Serverless Functions on Vercel) with Groq (`openai/gpt-oss-120b`, then `openai/gpt-oss-20b`), and DeepSeek (`deepseek-flash`) as fallback
- **State & Routing:** React Context (Theme & Bilingual Language), `react-router-dom` v7, `react-helmet-async`
- **Testing:** Vitest (Unit testing with Testing Library), Playwright (E2E browser automation)
- **CI/CD & Hosting:** GitHub Actions CI, Vercel Serverless Hosting

---

## ⚡ Recent Implementations & Upgrades
 
1. **Nabla, an Assistant That Cannot Invent, & Quick Chips:**
   - The model only chooses which lines of the profile answer a question; the site prints them word for word, in the visitor's language.
   - Bilingual `QuickChips.jsx` suggestions for immediate 1-click recruiter interaction.
2. **Executive Thought Leadership Blog:**
   - 3 published full-length articles (*From Government PMO to Leading Global AI Strategies*, *My Story with Artificial Intelligence*, and *The UI/UX Maze: From Window Sales and Levantine Kitchens to the Lifesaver of AI*).
   - Rich structured Markdown rendering with support for numbered points, bullets, bold, and italic highlights.
   - Reading progress bar and full SEO/JSON-LD schemas for articles and breadcrumbs.
3. **Conversion & User Experience:**
   - Direct PDF Download CV action and 1:1 Strategy Call scheduling CTA in `AboutMe.jsx`.
   - Animated clipboard copy feedback via `Toast.jsx`.
   - Bilingual language preference persistence via `localStorage`.
4. **Performance & Asset Optimization:**
   - Image optimization using WebP (`profile.webp` at 35 KB, saving ~1.18 MB over raw JPG).
   - Clean manual chunking in `vite.config.js` and elimination of redundant scroll observers.
   - Singleton HTTP client connection pooling in `api/chat.py`.
5. **SEO, a11y & Web Standards:**
   - Normalized semantic heading hierarchy (`h1` -> `h2` -> `h3`).
   - Automated post-build sitemap generation indexing 4 dynamic URLs (`/`, `/blog/from-pmo-to-ai-leadership`, `/blog/my-path-to-ai`, `/blog/the-ui-ux-dilemma-and-ai`).
6. **Quality & CI/CD:**
   - Vitest unit tests, pytest API tests and Playwright E2E tests integrated into `.github/workflows/ci.yml`.

---

## 🚀 Local Development

### 1. Environment Setup

Create `portfolio/.env.local`:

```env
GROQ_API_KEY=your-groq-api-key
```

### 2. Start Servers

**Terminal 1 — Backend (FastAPI):**
```powershell
.\start-backend.ps1
```

**Terminal 2 — Frontend (Vite):**
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## 🧪 Testing

```bash
npm run lint          # Run ESLint validation
npm test              # Run Vitest unit tests
npm run lines         # Rewrite the assistant's lines after a change in src/data/content.js
python -m pytest tests -q # Run API tests, with a stand-in for the model
npm run build         # Build production assets + generate sitemap.xml
npm run test:e2e      # Run Playwright E2E tests
npm run test:e2e:live # Run live smoke test against active backend
```

---

## 🔒 Security & Hardening

- **Rate Limiting:** `slowapi` restricts chatbot requests to 15 req/min per IP.
- **Payload Validation:** Pydantic models refuse empty messages, cut each one at 1,000 characters and cap the message history.
- **No Model Text Reaches a Visitor:** The API prints lines of the profile by name and drops everything else that the model returns.
- **Security Headers:** Strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `no-store` caching on API routes configured in `vercel.json`.
- **Error Sanitization:** 5xx errors return sanitized client messages, avoiding any credential or upstream leakage.
