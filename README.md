# PortfolioForge: The Anti-Template Portfolio Builder

A portfolio builder for developers and creatives that generates **unique, code-based portfolios** instead of using templates. Each site is procedurally generated based on your personality and work.

## Features

- **Personality Quiz**: Answer questions about your style
- **AI-Generated Design**: Uses local LLM to generate a custom color palette, layout, and animations
- **Component Library**: Choose from 50+ pre-built sections
- **Export Options**: Export as Next.js project, static HTML, or deploy to Vercel/Netlify
- **Live Preview**: See changes in real-time as you customize

## Tech Stack

- **Builder**: Next.js with a visual editor (GrapesJS or custom React DnD)
- **AI**: Ollama (for color palette generation and copy suggestions)
- **Export**: Code generation engine that outputs clean, production-ready code
- **Hosting**: Built-in deploy to Vercel/Netlify via their APIs

## Setup

```bash
npm install
npm install grapesjs react-dnd ollama
npm run dev
```

## Development

```bash
npm run dev
```
