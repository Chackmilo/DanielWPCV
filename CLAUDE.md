# CLAUDE.md

This file provides guidance to Claude Code and other AI assistants working in this repository.

## Working Directory

All active application code lives in `portfolio/`. Run all commands below from `portfolio/`, not the root directory.

## Commands

```bash
# from portfolio/
.\start-frontend.ps1 # Recommended: runs Vite dev server on :5173 with port cleanup
.\start-backend.ps1  # Recommended: runs Python FastAPI chatbot on :8000
npm run build        # vite build → dist/, then runs generate-sitemap.js
npm run lint         # eslint (0 errors/warnings)
npm test             # vitest run
npm run lines        # after a change in content.js: rewrites the lines that the assistant shows
python -m pytest tests -q  # the chat endpoint, with a stand-in for the model
npm run test:e2e     # playwright e2e (mocked /api/chat)
npm run test:e2e:live# opt-in live smoke test against live backend
npm run preview      # serve the production build locally
```

Run a single JS unit test: `npx vitest run src/context/ThemeContext.test.jsx`.

## Architecture & Code Conventions

Single-page React 19 portfolio (Vite 7, TailwindCSS v4, Framer Motion) with a Python FastAPI serverless backend deployed on Vercel.

**Design System ("Obsidian Command"):**
- Display font: `@fontsource/outfit` (600, 700, 800) imported in `main.jsx`.
- Palette: Deep Obsidian (`#0B0F17`), Electric Emerald (`#10B981`), Cobalt Indigo (`#6366F1`), Amber (`#F59E0B`).
- Utility classes: `.glass-card` defined in `src/App.css`.

**Provider Hierarchy (`main.jsx` & `App.jsx`):**
`HelmetProvider` → `BrowserRouter` → `ErrorBoundary` → `ThemeProvider` → `LanguageProvider`.
Routes: `/` (Home), `/blog/:id` (BlogPost), `*` (NotFound 404). Sticky `Navbar` and `Footer` live outside `<Routes>`.

**Semantic SEO & Headings:**
- Each page must have strictly **one `<h1>` element** (Hero on Home, Post title on BlogPost).
- Sub-sections follow strict heading hierarchy (`h1` → `h2` → `h3`).
- The Navbar brand logo uses a `<span>` element to preserve the heading hierarchy.
- Route-specific canonical links are managed dynamically via `<Helmet>` in `Home`, `BlogPost`, and `NotFound`.

**Bilingual Data Structure & Persistence:**
- All user-facing content is structured in `{ en, es }` dictionaries in `src/data/content.js` and `src/data/blog.js`.
- `LanguageProvider` persists preferences in `localStorage` and starts in English.
- Components retrieve text via `const { t } = useLanguage()` -> `t(obj.en, obj.es)`. Do not hardcode strings inside component JSX.

**Blog System:**
- 3 published articles in `src/data/blog.js`: `from-pmo-to-ai-leadership`, `my-path-to-ai`, and `the-ui-ux-dilemma-and-ai`.
- `BlogPost.jsx` parses Markdown headers, bold, italics, numbered lists, and bullet points.
- `generate-sitemap.js` dynamically extracts all post IDs and dates post-build into `dist/sitemap.xml`.

**Performance & Asset Patterns:**
- Profile image uses `<picture>` serving `profile.webp` (35 KB) with fallback to `profile.jpg`.
- Below-the-fold sections (`Projects`, `Education`, `Recommendations`, `Blog`, `Certifications`) are loaded lazily via `React.lazy` and wrapped in their own `<ErrorBoundary>` with `<Suspense>` fallbacks.

**Nabla Chatbot Architecture:**
- **The assistant writes nothing.** The model reads the lines of the profile, each beside its name, and returns names. `api/profile_lines.py` prints those lines, word for word, in the language of the question, and drops whatever else the model returned: it can choose a wrong line, never invent one. Keep it so: the model's own text must not reach a visitor.
- **The lines are the page's own text.** `src/data/lines.js` gathers them from `src/data/content.js`, where `chat.lines` adds the few that the page does not show. `npm run lines` writes them to `api/profile_lines.json`, which the API reads; a test fails while that file is out of date.
- **The code completes the certifications of an issuer that the question asks for** (`completed`): the model leaves out those whose title does not say "Google" or "IBM". It only adds lines, and a question about one certification gets no others.
- **The suggested questions never reach the model.** `chat.suggestions` in `content.js` holds, for each, the lines chosen by hand, by name: inserting a line above one of them moves the numbers.
- **An answer that names no line is a failure** (502), not "that is not in the profile", which only the model may decide, with `none`.
- **Groq's free plan allows, for each model, 8,000 tokens and 10 requests per minute, and 200,000 tokens and 100 requests per day: 40 questions when its cache holds nothing.** Hence the order of `get_llm_providers` (`gpt-oss-120b`, then `gpt-oss-20b`, then DeepSeek), the short history, and the lines at the top of the prompt, alike for every visitor: tokens that the provider has in its cache do not count. The oldest messages stay out of a request that they would take over the limit; a test fails when the lines alone no longer fit.
- **The tests replace the model,** so they say nothing about how well it chooses. To see that, put `GROQ_API_KEY` in `portfolio/.env` and run `python api/test_agent.py`, after any change to `INSTRUCTIONS` or to the lines.
- `api/chat.py` admits 15 requests per minute from one IP address (`slowapi`, with `X-Forwarded-For` support).

## Continuous Integration & Quality Checks

GitHub Actions workflow at `.github/workflows/ci.yml` executes `npm run lint`, `npm test`, the pytest suite of the chat endpoint, and `npm run test:e2e` automatically on pull requests and pushes to `main`.
