# Development Scripts Guide

Quick reference for npm/pnpm scripts to boost your development workflow.

## Quick Commands

### Most Used (Save Time!)

```bash
# One-command fix everything (format + lint + organize imports)
pnpm fix

# Quick check with auto-fix (safe fixes only)
pnpm check

# Validate before push (type-check + lint)
pnpm validate
```

## All Available Scripts

### Development
- `pnpm dev` - Start Next.js development server
- `pnpm build` - Build production bundle
- `pnpm start` - Start production server

### Code Quality (Auto-fix)
- `pnpm fix` - **Recommended**: Format + lint + organize imports (auto-fix everything)
- `pnpm check` - Biome check with safe auto-fixes
- `pnpm check:unsafe` - Biome check with unsafe auto-fixes (use with caution)
- `pnpm format` - Format code with Biome
- `pnpm lint:fix` - Lint and auto-fix issues

### Code Quality (Check Only)
- `pnpm lint` - Check for lint errors (no auto-fix)
- `pnpm type-check` - Run TypeScript type checking
- `pnpm validate` - Run type-check + lint (good before push)
- `pnpm ci` - CI mode check (strict, no auto-fix)

### Utilities
- `pnpm clean` - Clean build artifacts and cache
- `pnpm migrate` - Migrate to latest Biome config
- `pnpm precommit` - Run checks on staged files (auto-runs via git hook)

## Pre-commit Hook

A git pre-commit hook is automatically installed that runs:
- Biome format and lint on staged files only
- Auto-fixes safe issues
- Prevents commits with errors

### Bypass hook (not recommended)
```bash
git commit --no-verify -m "message"
```

## Recommended Workflow

### Before Starting Work
```bash
pnpm clean  # Clean cache if having issues
```

### During Development
```bash
# Run this frequently to catch issues early
pnpm fix
```

### Before Committing
```bash
# Validate everything (optional, pre-commit hook will run anyway)
pnpm validate
```

### Before Pushing
```bash
# Final validation
pnpm validate && pnpm build
```

## Tips

1. **Use `pnpm fix` often** - It's fast and fixes most issues automatically
2. **Trust the pre-commit hook** - It prevents bad commits
3. **Run `pnpm validate` before PR** - Catches type errors + lint issues
4. **Use `pnpm check:unsafe` carefully** - Review changes before committing

## Docker Commands

### Manual Docker Commands

```bash
# Build production image
docker build -t form-lab:latest .

# Build and test lint stage
docker build --target lint -t form-lab:lint .

# Run production container
docker-compose up -d

# Run development container with hot reload
docker-compose --profile dev up dev

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

## VS Code Integration

Already configured in `.vscode/settings.json`:

- Auto-format on save
- Auto-organize imports on save
- Auto-fix lint issues on save
