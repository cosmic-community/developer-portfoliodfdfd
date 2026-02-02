# Developer Portfolio

![Developer Portfolio](https://imgix.cosmicjs.com/6a735170-001d-11f1-b91d-efcd7d612f78-photo-1556742049-0cfed4f6a45d-1770026175789.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive portfolio website for web developers built with Next.js 16 and powered by Cosmic CMS. Showcase your projects, skills, work experience, and testimonials in a beautiful, professional format.

## Features

- 🎨 **Modern Design** - Clean, minimalist UI with smooth animations
- 📱 **Fully Responsive** - Looks great on desktop, tablet, and mobile
- ⚡ **Fast Performance** - Server-side rendering for optimal speed
- 🔄 **Dynamic Content** - All content managed through Cosmic CMS
- 🛠️ **Skills Showcase** - Categorized skills with proficiency levels
- 💼 **Work Timeline** - Professional experience in timeline format
- 💬 **Testimonials** - Client feedback with photos
- 🔍 **SEO Optimized** - Proper meta tags and semantic HTML

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69807401912368bd12212ff1&clone_repository=698077bc912368bd122134de)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a web developer portfolio with projects, skills, work experience, and testimonials"

### Code Generation Prompt

> "Based on the content model I created for 'Create a content model for a web developer portfolio with projects, skills, work experience, and testimonials', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS for content management

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your portfolio bucket set up

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
4. Add your Cosmic credentials to `.env.local`
5. Run the development server:
   ```bash
   bun dev
   ```
6. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

### Fetching Projects with Related Skills
```typescript
const response = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);
```

### Fetching Skills by Category
```typescript
const response = await cosmic.objects
  .find({ type: 'skills' })
  .props(['id', 'title', 'slug', 'metadata']);
```

### Fetching Work Experience
```typescript
const response = await cosmic.objects
  .find({ type: 'work-experience' })
  .props(['id', 'title', 'slug', 'metadata']);
```

## Cosmic CMS Integration

This portfolio uses the following Cosmic object types:
- **Skills** - Technical skills with category and proficiency
- **Projects** - Portfolio projects with images and technologies
- **Work Experience** - Professional experience with dates
- **Testimonials** - Client testimonials with photos

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Netlify
1. Push your code to GitHub
2. Connect repository to Netlify
3. Set build command to `bun run build`
4. Add environment variables
5. Deploy!

## Environment Variables

Required environment variables:
- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket slug
- `COSMIC_READ_KEY` - Your Cosmic read key
- `COSMIC_WRITE_KEY` - Your Cosmic write key (optional)
<!-- README_END -->