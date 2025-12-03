# Customization Guide

This guide will help you customize your portfolio website with your own information.

## Quick Start

1. Open `data/portfolio.ts`
2. Replace all placeholder text with your information
3. Update social media links
4. Add your projects
5. Update work experience and education
6. Run `npm run dev` to see your changes

## Detailed Customization

### 1. Personal Information

Update the `personal` object in `data/portfolio.ts`:

```typescript
personal: {
  name: "Your Full Name",
  title: "Your Job Title",
  bio: "Your bio description here...",
  email: "your.email@example.com",
  phone: "+1 234 567 890",
  cvLink: "/path/to/your/cv.pdf", // Place your CV in the public folder
}
```

### 2. Social Media Links

Update the `social` object:

```typescript
social: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  instagram: "https://instagram.com/yourusername",
}
```

### 3. Technologies

Update your tech stack:

```typescript
technologies: {
  frontend: "Next.js / React / TypeScript / Tailwind CSS",
  backend: "Node.js / Express / PostgreSQL / MongoDB",
  design: "Figma / Adobe XD / Photoshop",
  workflow: "Git / Docker / CI/CD / Vercel",
}
```

### 4. About Section

Replace the `about` array with your own paragraphs:

```typescript
about: [
  "Your first paragraph about yourself...",
  "Your second paragraph...",
  "Your third paragraph...",
]
```

### 5. Projects

Add your projects to the `projects` array:

```typescript
projects: [
  {
    title: "Project Name",
    subtitle: "— Project Type or Category",
    tags: ["React", "Next.js", "TypeScript"],
    description: "Detailed description of your project...",
    link: "https://your-project-url.com",
  },
  // Add more projects...
]
```

### 6. Work Experience

Update the `experience` array:

```typescript
experience: [
  {
    company: "Company Name",
    period: "• Jan 2020 - Present",
    role: "Your Role Title",
    tags: ["React", "Node.js", "TypeScript"],
  },
  // Add more experiences...
]
```

Also update the total experience duration:

```typescript
workExperienceDuration: "5 years 3 months",
```

### 7. Education

Update the `education` array:

```typescript
education: [
  {
    degree: "Bachelor of Science in Computer Science",
    period: "• 2016 - 2020",
    institution: "University Name",
  },
]
```

### 8. Contact

Update the calendar link (if you use Cal.com or similar):

```typescript
contact: {
  calendarLink: "https://cal.com/your-username",
}
```

## Adding Your CV

1. Place your CV PDF file in the `public` folder
2. Update the `cvLink` in `data/portfolio.ts` to point to your file:
   ```typescript
   cvLink: "/your-cv-filename.pdf"
   ```

## Changing Colors

### Background Color

The default background is sky blue (`#87CEEB`). To change it:

1. Edit `tailwind.config.ts`:
   ```typescript
   colors: {
     background: "#YOUR_COLOR", // e.g., "#1a1a1a" for dark
     foreground: "#FFFFFF",
   }
   ```

2. Or edit `app/globals.css`:
   ```css
   :root {
     --background: #YOUR_COLOR;
   }
   ```

### Text Color

Text color is white by default. To change it, update the `foreground` color in `tailwind.config.ts` and `app/globals.css`.

## Adding Images

If you want to add a profile image or project images:

1. Place images in the `public` folder
2. Reference them in your components:
   ```tsx
   <Image src="/your-image.jpg" alt="Description" width={500} height={300} />
   ```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Need Help?

If you encounter any issues:
1. Check that all required fields in `data/portfolio.ts` are filled
2. Ensure all links are valid URLs
3. Make sure your CV file exists in the `public` folder if you're linking to it
4. Check the browser console for any errors

