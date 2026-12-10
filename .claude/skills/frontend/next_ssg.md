# Next.js SSG/SSR Skill

## Description
Next.js Static Site Generation and Server Side Generation for modern web applications.

## When to Use
- Building with Next.js framework
- Need SEO-optimized pages or static generation
- Server-side rendering requirements

## Key Concepts
- getStaticProps for SSG
- getServerSideProps for SSR
- Dynamic routing with [slug]
- Incremental Static Regeneration (ISR)
- API routes creation
- Image optimization
- Metadata and head configuration

## Tags
next.js, ssg, ssr, optimization

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```tsx
// getStaticProps for SSG
export async function getStaticProps({ params }) {
  const posts = await getPosts();
  return {
    props: { posts },
    // Revalidate every 60 seconds
    revalidate: 60,
  };
}

// Dynamic route
export default function Post({ params }) {
  return <div>{params.slug}</div>;
}
```