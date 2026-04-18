## Detailed Explanation of Next.js Metadata Configuration

Here's a comprehensive step-by-step breakdown of the metadata configuration for CF International:

### 1. Basic Metadata Structure

```js
export const metadata: Metadata = {
  title: {
    default:
      "CF International – Student Visa & Job Visa Experts | IELTS Preparation Courses",
    template: "%s | CF International",
  },
  description:
    "CF International: Your trusted partner for student visas, job visas, and IELTS preparation...",
  keywords: [
    "student visa",
    "job visa",
    "IELTS preparation",
    // ... 13 more keywords
  ].join(", "),
};
```

### Explanation:

- `title.default`: The main title that appears on browser tabs when no specific page title is provided

  - Format: Brand Name - Primary Services | Secondary Services
  - Contains main SEO keywords: "Student Visa", "Job Visa", "IELTS Preparation"

- `title.template`: Pattern for all other pages

  - `%s` gets replaced with individual page titles
  - Example: `Contact Us | CF International`

- `description`: 160-300 character SEO description

  - Appears in Google search results
  - Clearly states core services and value proposition

- `keywords`: Array of 16 relevant search terms
  - Joined into comma-separated string
  - Includes geographic targeting ("Bangladesh")
  - Covers all service areas: visas, IELTS, education, immigration

## 2. Company & Author Information

```js
  authors: [{ name: "CF International" }],
  creator: "CF International",
  publisher: "CF International",
```

### Explanation:

- `authors`: Who created the content
- `creator`: Who owns/created the website
- `publisher`: Who published the website
- All set to "CF International" for brand consistency and authority signals

### 3. Contact & Format Detection

```js
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
```

### Explanation:

- **Mobile Browser Optimization**
- **When `email: true` is set**, mobile browsers automatically:

  - Detect email addresses in the content
  - Make them clickable `mailto:` links

- The same behavior applies to:

  - Physical addresses
  - Phone numbers

- **Benefit:**  
  Improves user experience on mobile devices by making contact information instantly actionable.

### 4. URL & Internationalization

```js
  metadataBase: new URL("https://www.cfinternational.com.bd"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "bn-BD": "/bn-BD",
    },
  },
```

### Explanation:

- `metadataBase`: Base URL for all relative paths

  - Ensures correct absolute URLs are generated
  - Critical for SEO and social sharing

- `canonical`: Primary URL for the homepage

  - Tells search engines this is the main version
  - Prevents duplicate content issues

- `languages`: Multi-language support
  - `en-US`: American English version
  - `bn-BD`: Bengali (Bangladesh) version
  - Important for targeting the local Bangladeshi audience

### 5. Social Media - Open Graph (Facebook/LinkedIn)

```js
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.cfinternational.com.bd",
    siteName: "CF International",
    title: "CF International – Student Visa & Job Visa Experts | IELTS Preparation",
    description: "Expert visa consultation and IELTS preparation services...",
    images: [
      {
        url: "https://www.cfinternational.com.bd/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CF International - Visa & Education Services",
      },
      // Second image for Bangladesh
    ],
  },
```

### Open Graph Protocol Explanation

- **Open Graph Protocol**: Used by Facebook, LinkedIn, WhatsApp to control how links are displayed when shared.

- `type: "website"`

  - Tells platforms the content is a website (not an article, product, etc.)

- `locale`

  - Defines content language and location
  - Example: `en_US` = US English

- `siteName`

  - Display name shown on social platforms

- `images`
  - Multiple optimized images can be provided
  - **Dimensions:** 1200 × 630 pixels (recommended for Facebook)
  - **Format:** JPG or PNG
  - **Alt text:** Description for accessibility
  - **Multiple images:** Platforms may choose different ones depending on context

### 6. Social Media - Twitter Cards

```js
  twitter: {
    card: "summary_large_image",
    title: "CF International – Visa Experts & IELTS Preparation",
    description: "Your trusted partner for student visas, job visas...",
    images: ["https://www.cfinternational.com.bd/twitter-image.jpg"],
    creator: "@cfinternationalbd",
    site: "@cfinternationalbd",
  },
```

### Twitter-Specific Metadata Explanation

- `card: "summary_large_image"`

  - Displays a large preview image when the link is shared in a tweet
  - Provides better visibility and engagement compared to smaller cards

- `creator`

  - The content creator’s official Twitter handle
  - Helps attribute the content to the individual or brand

- `site`

  - The website’s official Twitter handle
  - Ensures brand consistency and authority signals

- **image**
  - A single image used specifically for Twitter cards
  - Different aspect ratios compared to Open Graph images
  - Recommended formats: JPG or PNG
  - Optimized for Twitter’s display requirements

### 7. Search Engine Instructions

```js
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
      noimageindex: false,
    },
  },
```

### Explanation:

- `robots`: Instructions for all search engines

  - `index: true`  
    Allow pages to be indexed by search engines

  - `follow: true`  
    Allow search engines to follow links on the page

- `googleBot`: Specific instructions for Google

  - `"max-video-preview": -1`  
    Allow full video previews in search results

  - `"max-image-preview": "large"`  
    Show large image previews in search results

  - `"max-snippet": -1`  
    Allow extended snippets in search results

  - `noimageindex: false`  
    Allow images to be indexed

### 8. Search Console Verification

```js
  verification: {
    google: "your-google-verification-code",
    // bing: "your-bing-verification-code",
  },
```

### Search Engine Ownership Verification

- **Google Search Console**

  - Add the verification code provided by Google here
  - Confirms ownership of the website to Google

- **Bing Webmaster Tools**

  - Verification code can be added (currently commented out but available)
  - Confirms ownership of the website to Bing

- **Purpose**
  - These verification codes prove to search engines that you own the website
  - Essential for accessing search analytics, indexing status, and performance insights

### 9. Favicons & App Icons

```js
  icons: {
    icon: [
      { url: "/favicon.ico" }, // Legacy browsers
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }, // Browser tabs
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, // Browser tabs
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }, // iOS home screen
    ],
    shortcut: ["/favicon.ico"], // Windows shortcuts
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
```

### Explanation:

- **Multiple icon sizes for different devices:**

- **16×16**

  - Browser tab icon (commonly used as the favicon in desktop browsers)

- **32×32**

  - Larger browser icon (used in some contexts like bookmarks or browser UI)

- **180×180**

  - iOS home screen app icon (when a user saves the site to their device)

- **favicon.ico**
  - Legacy support file that can contain multiple sizes
  - Ensures compatibility with older browsers and systems

### 10. Progressive Web App (PWA) Features

```js
  manifest: "/site.webmanifest",
  themeColor: "#2563eb",
```

### Explanation

- `manifest`

  - Web app manifest file used for Progressive Web Apps (PWA)
  - Defines app name, icons, and colors for "Add to Home Screen" functionality
  - Ensures consistent branding when users install the app on mobile devices

- `themeColor: "#2563eb"`: Brand blue color (`#2563eb`)
  - Used by browsers for:
    - Address bar styling
    - Task switcher appearance
  - Should match brand colors for consistency and recognition

### 11. Mobile Responsiveness

```js
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
```

### Explanation

- **Mobile Optimization**

- `width: "device-width"`

  - Matches the screen width of the device
  - Ensures responsive layout across different mobile devices

- `initialScale: 1`

  - Sets the initial zoom level when the page loads
  - Prevents automatic zooming (no zoom on load)

- `maximumScale: 5`
  - Allows users to zoom in up to 5×
  - Improves accessibility and user control

### 12. Additional Metadata

```js
  category: "education",
  classification: "Visa Services, IELTS Preparation, Education Consultancy",
  bookmarks: ["https://www.cfinternational.com.bd"],
  archives: ["https://www.cfinternational.com.bd/blog"],
  assets: ["https://www.cfinternational.com.bd/assets"],
  referrer: "origin-when-cross-origin",
```

### Explanation

- `category`

  - Industry classification of the website
  - Example: `education`

- `classification`

  - More detailed service categories
  - Helps define the specific niche or services offered

- `bookmarks`

  - URLs that users might bookmark for quick access
  - Useful for highlighting important or frequently visited pages

- `archives`

  - Blog or archive section of the site
  - Provides historical content and improves site structure

- `assets`

  - Asset directory for crawlers
  - Ensures search engines can locate and index static resources (images, CSS, JS)

- `referrer`
  - Privacy/security setting for link sharing
  - Controls how much referrer information is passed when users navigate between sites

### SEO Strategy Summary

### 1. Keyword Strategy

- **Primary Keywords**:

  - "student visa"
  - "job visa"
  - "IELTS preparation"

- **Secondary Keywords**:

  - "study abroad"
  - "visa consultation"
  - "university admission"

- **Geographic Keywords**:
  - "Bangladesh study abroad"
  - "IELTS Bangladesh"

---

### 2. Target Audience

- Bangladeshi students seeking overseas education
- Professionals looking for job visas
- IELTS test takers in Bangladesh

---

### 3. Technical SEO

- ✅ Mobile optimized
- ✅ Multi-language support
- ✅ Social media integration
- ✅ PWA ready
- ✅ Search engine friendly

---

### 4. Brand Positioning

- Trusted partner / experts
- Comprehensive service provider
- Localized for Bangladesh market

---

### Summary

This metadata configuration provides **excellent SEO foundations** while ensuring a **great user experience** across all platforms and devices.
