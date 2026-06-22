# Julia Ndawi — Portfolio Website

A modern, animated personal portfolio inspired by [this Pinterest design](https://pin.it/2tgf02ZXG) — dark theme, orange accents, sidebar navigation, and split hero with profile photo.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 + React 19 |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Smooth Scroll | Lenis |
| Language | TypeScript |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Profile Photo

Save your photo as:

```
public/images/profile.jpg
```

Recommended: square crop, at least 400×400px. Until the file is added, the site shows your initials as a fallback.

## Customization

Edit **`src/data/portfolio.ts`** for all content — bio, projects, experience, links.

## Push to GitHub

### 1. Log in to GitHub CLI (one-time)

```bash
gh auth login
```

Follow the prompts (choose GitHub.com → HTTPS → Login with browser).

### 2. Create the repository and push

```bash
cd c:\Users\julia.ndawi\Documents\julia-Assignments\julia_port

git add .
git commit -m "Add portfolio website with sidebar layout and animations"
git branch -M main
gh repo create julia-portfolio --public --source=. --remote=origin --push --description "Personal portfolio - Julia Ndawi"
```

This creates **https://github.com/juliandawi/julia-portfolio** and pushes your code.

### 3. Deploy on Vercel (optional)

1. Go to [vercel.com](https://vercel.com) and import the GitHub repo
2. Deploy — no extra config needed for Next.js

## Project Structure

```
src/
├── app/           # Layout, page, global styles
├── components/    # Sidebar, Hero, sections
├── data/          # Portfolio content (CV data)
└── hooks/         # Scroll-spy for sidebar nav
```

## Links

- LinkedIn: [linkedin.com/in/juliandawi](https://www.linkedin.com/in/juliandawi/)
- GitHub: [github.com/juliandawi](https://github.com/juliandawi)
