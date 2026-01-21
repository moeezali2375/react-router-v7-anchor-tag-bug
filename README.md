# React Router v7 - Trailing Slash Anchor Bug

Demonstrates a bug in React Router v7 where navigating back from anchor tags on routes with trailing slashes causes infinite revalidation loops.

## The Bug

**Steps**: Navigate to route with trailing slash → Click anchor link → Press browser back button  
**Result**: Application crashes or infinite revalidation loop

## Setup

```bash
npm install
npm run dev
```

## Reproduce

1. Navigate to `http://localhost:5174/test-loop/`
2. Click any anchor link (red or green)
3. Press browser back button
4. Observe infinite revalidation in console

**Tech Stack**: React Router v7.12.0, React v19.2.3, Vite v7.1.7, TypeScript v5.9.2

## Key Files

- `app/root.tsx` - Enforces trailing slashes via loader redirect
- `app/routes/test-loop.tsx` - Test route with anchor links and loader logging
