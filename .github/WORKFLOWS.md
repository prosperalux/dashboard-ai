# GitHub Actions CI/CD Workflows

This project uses automated GitHub Actions workflows for continuous integration and deployment.

## Workflows

### 1. **Build and Test** (`.github/workflows/build.yml`)
**Triggers:** Push to `main` or `develop`, Pull requests

Tests the dashboard across multiple Node.js versions (18.x, 20.x, 22.x):
- ✅ Install dependencies
- ✅ Run linter (oxlint)
- ✅ Build project (Vite)
- ✅ Validate build artifacts
- ✅ Upload artifacts for 5 days

**Status Badge:**
```markdown
[![Build and Test](https://github.com/prosperalux/dashboard-ai/actions/workflows/build.yml/badge.svg)](https://github.com/prosperalux/dashboard-ai/actions/workflows/build.yml)
```

### 2. **Code Quality** (`.github/workflows/quality.yml`)
**Triggers:** Push to `main` or `develop`, Pull requests

Performs strict code quality checks:
- ✅ TypeScript type checking (`tsc --noEmit`)
- ✅ Linting with oxlint
- ✅ Production build validation

Runs on latest Node.js version for fast feedback.

### 3. **Deploy to Production** (`.github/workflows/deploy.yml`)
**Triggers:** Push to `main` branch (or manual via `workflow_dispatch`)

Automatically deploys the built dashboard to GitHub Pages:
- ✅ Build and lint validation
- ✅ Upload to GitHub Pages
- ✅ Live at: [https://prosperalux.github.io/dashboard-ai](https://prosperalux.github.io/dashboard-ai)

**Prerequisites:**
- Enable GitHub Pages in repository Settings
- Set source to "GitHub Actions" deployment

### 4. **Release** (`.github/workflows/release.yml`)
**Triggers:** Push version tags (e.g., `v1.0.0`, `v1.2.3`)

Creates GitHub releases and uploads build artifacts:
- ✅ Tag detection (v*)
- ✅ Automatic release creation
- ✅ Upload dist/ folder as release assets

**Usage:**
```bash
# Create a version tag
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

## Configuration

### Local Requirements
- Node.js 18.x or higher
- npm (included with Node.js)

### GitHub Settings

1. **Enable GitHub Pages:**
   - Go to repository **Settings** → **Pages**
   - Source: **GitHub Actions**
   - Custom domain: (optional)

2. **Branch Protection (Recommended):**
   - Go to repository **Settings** → **Branches** → **Add rule**
   - Branch name pattern: `main`
   - ✅ Require status checks to pass (select "build")
   - ✅ Require code reviews

3. **Secrets (if needed):**
   - Currently no external secrets required
   - GitHub-provided `GITHUB_TOKEN` is used for releases

## Monitoring Workflows

### View Workflow Status
1. Go to **Actions** tab in GitHub repository
2. Select a workflow to see all runs
3. Click a run to see detailed logs

### Workflow Badges
Add to README.md:
```markdown
[![Build and Test](https://github.com/prosperalux/dashboard-ai/actions/workflows/build.yml/badge.svg)](https://github.com/prosperalux/dashboard-ai/actions/workflows/build.yml)
[![Code Quality](https://github.com/prosperalux/dashboard-ai/actions/workflows/quality.yml/badge.svg)](https://github.com/prosperalux/dashboard-ai/actions/workflows/quality.yml)
[![Deploy](https://github.com/prosperalux/dashboard-ai/actions/workflows/deploy.yml/badge.svg)](https://github.com/prosperalux/dashboard-ai/actions/workflows/deploy.yml)
```

## Troubleshooting

### Build Fails on GitHub but Works Locally
- Clear npm cache: `npm cache clean --force`
- Reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check Node.js version matches CI environment

### Deploy to Pages Not Working
- Verify **Settings** → **Pages** is configured
- Check build produces `dist/` folder
- Ensure no `dist/` entry in `.gitignore`

### Workflow Timeout
- Default timeout: 360 minutes per job
- Increase if needed via `timeout-minutes` in workflow

## Local Testing

Run the same checks locally before pushing:
```bash
# Install dependencies
npm install

# Run linter
npm run lint

# Type checking
npx tsc --noEmit

# Build
npm run build

# Result: ready to push!
```

## Next Steps

1. **Enable GitHub Pages deployment** in repository settings
2. **Create first release tag** once satisfied with workflow runs:
   ```bash
   git tag -a v1.0.0 -m "Initial release"
   git push origin v1.0.0
   ```
3. **Monitor Actions** tab for workflow execution
4. **Share public dashboard link** from GitHub Pages

## Workflow Statistics

- **Average build time:** ~45-60 seconds
- **Node versions tested:** 3 (18, 20, 22)
- **Build artifact size:** ~200 kB (zipped)
- **GitHub Pages deployment:** Automatic on main push

