# Lumina AI Dashboard

A responsive React + Vite dashboard for monitoring AI usage, model performance, costs, and recent workspace activity.

[![Build and Test](https://github.com/prosperalux/dashboard-ai/actions/workflows/build.yml/badge.svg)](https://github.com/prosperalux/dashboard-ai/actions/workflows/build.yml)
[![Code Quality](https://github.com/prosperalux/dashboard-ai/actions/workflows/quality.yml/badge.svg)](https://github.com/prosperalux/dashboard-ai/actions/workflows/quality.yml)
[![Deploy](https://github.com/prosperalux/dashboard-ai/actions/workflows/deploy.yml/badge.svg)](https://github.com/prosperalux/dashboard-ai/actions/workflows/deploy.yml)

## Features

- 📊 **Real-time metrics** - Track AI API usage, response times, success rates, and costs
- 📈 **Request analytics** - Visual graphs of request volume trends
- 🤖 **Model performance** - Compare metrics across different AI models
- ⚡ **Responsive design** - Works on desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Clean, professional dashboard with Lumina color scheme
- ⚙️ **TypeScript** - Full type safety with strict checking
- 🚀 **Production ready** - Optimized builds with Vite

## Local setup

```bash
npm install
npm run dev
```

Build for production with `npm run build`. VS Code tasks for development and builds are included in `.vscode/tasks.json`.

## Continuous Integration & Deployment

This project uses GitHub Actions for automated testing, linting, and deployment:

- **Build & Test** - Validates on Node 18, 20, and 22
- **Code Quality** - Type checking, linting, and build validation
- **GitHub Pages** - Auto-deploys to production on main branch push
- **Releases** - Create releases by pushing version tags (e.g., `git tag v1.0.0`)

See [`.github/WORKFLOWS.md`](.github/WORKFLOWS.md) for detailed workflow documentation.

## Deployment

The dashboard is automatically deployed to GitHub Pages on every push to main:
- 🌐 **Live URL:** https://prosperalux.github.io/dashboard-ai
- 📦 **Build artifacts** uploaded automatically
- ✅ **Quality checks** run before deployment

## Tech Stack

- **React 19** - Modern UI library with hooks
- **Vite 8** - Lightning-fast build tool
- **TypeScript 6** - Full type safety
- **Oxlint** - Fast, extensible linter
- **GitHub Actions** - CI/CD automation

## Development Workflow

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make changes and test locally: `npm run dev`
3. Lint and build: `npm run lint && npm run build`
4. Commit with clear messages
5. Push and create a pull request
6. Automated checks will run - all must pass before merge

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

---

**Repository:** [prosperalux/dashboard-ai](https://github.com/prosperalux/dashboard-ai)
