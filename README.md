# AI Resume Analyzer

AI Resume Analyzer is a production-oriented React + Tailwind + Express web app that lets users paste or upload a resume, receive an AI-powered resume score, identify missing skills, explore role suggestions, and review salary estimates by country.

## Features

- Homepage with strong SEO headline, subheading, CTA, paste box, and PDF upload
- Results page with score progress bar, missing skills, improvements, salary range, and download/share actions
- 30+ static SEO pages for resume checker, ATS, and salary long-tail keywords
- FAQ and Article schema markup
- `sitemap.xml`, `robots.txt`, Open Graph metadata, and clean URL structure
- Legal pages: privacy policy, terms of service, disclaimer
- AdSense placeholders below header, inside blog content, and after results
- Optional email capture popup and dummy recently analyzed resumes
- Express API with OpenAI integration and heuristic fallback
- Vercel-ready frontend + API structure

## Folder structure

```text
.
├── api/
├── public/
├── scripts/
├── server/
├── src/
│   ├── components/
│   ├── content/
│   ├── lib/
│   └── pages/
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

- Vite runs the frontend on its default port.
- Express runs on `http://localhost:3000`.
- Update the frontend API URL strategy only if you choose to separate origins in development.

## Build for production

```bash
npm run build
npm run start
```

The build process:

1. Builds the React frontend with Vite.
2. Pre-renders the homepage, results page, 30+ SEO content pages, and legal pages into `dist/`.
3. Generates `sitemap.xml` and `robots.txt`.

## OpenAI API integration

1. Create an API key in the OpenAI dashboard.
2. Add `OPENAI_API_KEY` to your environment variables.
3. Optionally set `OPENAI_MODEL`. The project defaults to `gpt-5`.
4. The backend falls back to heuristic analysis if the API key is missing, which is useful for development and demo environments.

The analysis endpoint accepts:

- `text`: pasted resume text
- `resume`: uploaded PDF or TXT file
- `country`: target country for salary estimation

Endpoint:

```text
POST /api/analyze
```

## Vercel deployment

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Add environment variables:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (optional)
6. Deploy.

The `api/index.js` file exposes the Express app as a Vercel serverless function, while the static pre-rendered pages are served from `dist/`.

## SEO notes

- Static route generation ensures content pages are crawlable.
- Every page gets a unique title, description, canonical URL, and OG tags.
- Blog pages also include FAQ and Article schema markup.
- Clean routes include examples like:
  - `/resume-checker`
  - `/blog/free-resume-checker-online`
  - `/salary/software-engineer-india`
  - `/legal/privacy-policy`

## Ad and email integrations

- AdSense sections are placeholders and ready for your publisher snippet.
- Email capture UI is included as a placeholder modal and can be connected to Mailchimp, ConvertKit, Resend, or any preferred ESP.
