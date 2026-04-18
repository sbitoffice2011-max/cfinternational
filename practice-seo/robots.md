# 🤖 Robots.txt & Meta Tags Guide for IELTS Platform

## 1. robots.txt File

Create this file in your Next.js public folder:

```js
# robots.txt for CFInternational IELTS Preparation Platform
# https://cfinternational.com.bd

User-agent: *
Allow: /
Disallow: /admin/
Disallow: /dashboard/
Disallow: /api/
Disallow: /private/
Disallow: /test/
Disallow: /staging/
Disallow: /wp-admin/
Disallow: /wp-includes/
Disallow: /search/
Disallow: /*?*
Disallow: /*/feed/
Disallow: /*/comments/
Disallow: /*/trackback/

# Block specific file types
Disallow: /*.sql$
Disallow: /*.log$
Disallow: /*.env$
Disallow: /*.ini$
Disallow: /*.xml$

# Allow important directories
Allow: /assets/
Allow: /images/
Allow: /fonts/
Allow: /css/
Allow: /js/

# Sitemaps
Sitemap: https://cfinternational.com.bd/sitemap.xml
Sitemap: https://cfinternational.com.bd/sitemap-index.xml

# Special instructions for search engines
Crawl-delay: 10
Clean-param: ref /ielts-tips/
Clean-param: session /practice-tests/

# Special instructions for specific bots
User-agent: Googlebot
Allow: /
Disallow: /admin/
Disallow: /api/
Crawl-delay: 5

User-agent: Bingbot
Allow: /
Disallow: /admin/
Disallow: /api/
Crawl-delay: 5

User-agent: ChatGPT-User
Allow: /
Disallow: /user-dashboard/
Disallow: /payment/

User-agent: FacebookExternalHit
Allow: /
Disallow: /private/
Crawl-delay: 2

User-agent: Twitterbot
Allow: /
Disallow: /private/

# Block scraping bots
User-agent: MJ12bot
Disallow: /

User-agent: AhrefsBot
Disallow: /

User-agent: SemrushBot
Disallow: /

User-agent: DotBot
Disallow: /

User-agent: CCBot
Disallow: /
```

## 2. Meta Robots Tags for Different Pages

### Global Layout (app/layout.tsx):

```js
// Add this to your head section
import { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
```

### Homepage Meta Robots:

```js
// app/page.tsx
export const metadata = {
  title: "CFInternational | IELTS Preparation & Study Abroad",
  description:
    "IELTS preparation platform with expert tutors, practice tests, and study abroad guidance. Achieve your target band score.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};
```

### Course Pages:

```js
// app/courses/[id]/page.tsx
export async function generateMetadata({ params }) {
  return {
    title: `IELTS ${params.id} Course | CFInternational`,
    description: `Comprehensive IELTS ${params.id} preparation course with practice tests, expert feedback, and study materials.`,
    robots: {
      index: true,
      follow: true,
    },
  };
}
```

### User Dashboard (No Index):

```js
// app/dashboard/page.tsx
export const metadata = {
  title: "My Dashboard - CFInternational",
  description: "Your IELTS preparation dashboard",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
  },
};
```

### Payment Pages (No Index):

```js
// app/payment/page.tsx
export const metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
  },
};
```

### 3. Detailed Explanation for Learning

### What is robots.txt?

```js
Purpose: A text file that tells search engine crawlers which pages/files they can or cannot request from your site.
Location: Always at root domain: https://cfinternational.com.bd/robots.txt
```

### Key Directives Explained:

1. **User-agent: **

```js
Applies to all search engine bots
```

2. Allow: /

```js
Allows crawling of entire site (default behavior)
```

3. Disallow: /admin/

```js
Blocks search engines from admin areas
Important for security and preventing exposure
```

4. Disallow: /api/

```js
Blocks API endpoints
Prevents unnecessary crawling of data endpoints
```

5. Crawl-delay: 10

```js
Asks crawlers to wait 10 seconds between requests
Reduces server load
```

6. Sitemap:

```js
Points to your XML sitemap location
Helps search engines discover all pages
```

### What are Meta Robots Tags?

```js
Purpose: HTML meta tags that give specific instructions to search engines about individual pages.
Location: In the <head> section of each HTML page.
```

### Common Meta Robots Values:

```js
// Allow indexing and following links
robots: { index: true, follow: true }

// Don't index but follow links (for privacy)
robots: { index: false, follow: true }

// No index, no follow (private pages)
robots: { index: false, follow: false }

// Additional parameters
robots: {
  index: true,
  follow: true,
  noimageindex: true,      // Don't index images
  nosnippet: true,         // Don't show snippets
  noarchive: true,         // Don't show cached version
  nocache: true,           // Don't cache
  'max-snippet': -1,       // Unlimited snippet length
  'max-image-preview': 'large', // Allow large image previews
  'max-video-preview': -1  // Unlimited video preview
}
```

## 4. Implementation in Next.js 14

### Option A: Static robots.txt (Recommended)

```js
# Create file at:
public/robots.txt
```

### Option B: Dynamic robots.txt API Route

```js
// app/robots.ts (or app/robots.txt/route.ts in Next.js 14)
import { NextResponse } from "next/server";

export async function GET() {
  const robotsTxt = `
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Sitemap: https://cfinternational.com.bd/sitemap.xml
`;

  return new NextResponse(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
```

5. 🏆 Best Practices for IELTS Platform

1. Index Public Content

- ✅ Course pages
- ✅ Blog posts
- ✅ Landing pages
- ✅ Resource pages

  2.Block Private Content

- ❌ User dashboards
- ❌ Payment pages
- ❌ Admin areas
- ❌ API endpoints

---

3. SEO Optimization

```js
// Use structured data for courses
export const metadata = {
  title: "IELTS Academic Preparation Course | CFInternational",
  description:
    "Complete IELTS Academic preparation with mock tests, expert feedback, and band 7+ guarantee.",
  keywords: [
    "IELTS",
    "IELTS preparation",
    "IELTS Bangladesh",
    "study abroad",
    "CFInternational",
  ],
  openGraph: {
    type: "website",
    url: "https://cfinternational.com.bd/courses/ielts-academic",
    title: "IELTS Academic Course",
    description: "Achieve band 7+ with our IELTS Academic preparation course",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Academic Course",
    description: "Band 7+ guaranteed",
    images: ["/twitter-image.jpg"],
  },
};
```

4. Sitemap Integration:

```js
<!-- public/sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://cfinternational.com.bd</loc>
    <lastmod>2024-01-15</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://cfinternational.com.bd/courses/ielts-academic</loc>
    <lastmod>2024-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

# 6. Testing Your Implementation:
```js
# Check robots.txt
curl https://cfinternational.com.bd/robots.txt

# Test with Google's robots.txt Tester
# (Available in Google Search Console)

# Validate meta tags
# Use: https://metatags.io/
```

# 📌 Key Takeaways for IELTS Platform SEO

1. **robots.txt = Global rules for crawlers**  
2. **Meta robots = Page-specific indexing rules**  
3. ✅ Always block sensitive areas (admin, API, user data)  
4. ✅ Always allow public content (courses, blog, resources)  
5. 🔄 Update regularly when adding new sections to your site  
6. 📊 Use Google Search Console to monitor crawling and indexing  


## Final Note
This setup ensures your IELTS platform is **properly indexed by search engines** while:  
- Protecting sensitive user information  
- Maintaining optimal SEO performance  
- Helping Bangladeshi students easily discover your IELTS preparation services