# Next.js Routing Skill

## Description
Next.js routing: file-based routing, dynamic routes, nested routes, and route groups.

## When to Use
- Building navigation in Next.js applications
- Creating dynamic pages with parameters
- Structuring complex page hierarchies

## Key Concepts
- File-based routing (pages/ or app/ directory)
- Dynamic routes with file names like [id].js
- Nested routes and folder structure
- Route groups for parallel routing
- Catch-all routes with [...slug]
- Link component for client-side navigation
- Redirects and rewrites

## Tags
next.js, routing, dynamic-routes

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```tsx
// Dynamic route: pages/posts/[id].js
export default function Post() {
  const { id } = useRouter();
  return <div>Post {id}</div>;
}

// Catch-all route: pages/blog/[...slug].js
// Handles /blog/a, /blog/a/b, /blog/a/b/c, etc.

// Link component
<Link href="/about">About</Link>

// Redirect
redirects: {
  '/old-page': '/new-page'
}
```