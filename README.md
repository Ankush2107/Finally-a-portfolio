# Portfolio Website

A modern, animated portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Sky blue background with white text
- ✨ Smooth animations and transitions
- 📱 Fully responsive design
- 🚀 Optimized for Vercel deployment
- ⚡ Fast and performant

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Update Your Information

All your personal information is centralized in `data/portfolio.ts`. Simply edit this file to update:

1. **Personal Information**: Name, title, bio, email, phone, CV link
2. **Social Links**: GitHub, LinkedIn, Instagram URLs
3. **Technologies**: Your tech stack for frontend, backend, design tools, and workflow
4. **About Section**: Your personal description paragraphs
5. **Projects**: Add your featured projects with title, subtitle, tags, description, and link
6. **Experience**: Your work experience entries
7. **Education**: Your educational background
8. **Work Experience Duration**: Total years and months of experience

Example:
```typescript
export const portfolioData = {
  personal: {
    name: "John Doe",
    title: "Full-Stack Developer",
    bio: "Your bio here...",
    email: "john@example.com",
    phone: "+1 234 567 890",
    cvLink: "/your-cv.pdf",
  },
  // ... rest of the data
};
```

### Update Colors

Edit `tailwind.config.ts` to change the background color:

```typescript
colors: {
  background: "#87CEEB", // Change this to your preferred color
  foreground: "#FFFFFF",
}
```

Or edit `app/globals.css` to change the CSS variable:

```css
:root {
  --background: #87CEEB; /* Your color here */
  --foreground: #FFFFFF;
}
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and deploy

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

### CI/CD (GitHub Actions + Vercel)

A GitHub Actions workflow at `.github/workflows/vercel.yml` now lint/builds every push and PR to `main`, then deploys to Vercel.

Set these GitHub secrets before merging:

- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `VERCEL_TOKEN` (from Vercel account settings)

Optional: add environment variables in Vercel (Project Settings → Environment Variables); `vercel pull` will fetch them during CI.

Triggers: push or pull request against `main`.

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## License

MIT

