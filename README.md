# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern UI/UX** - Beautiful, responsive design with smooth animations
- 🚀 **Next.js 16** - Built with the latest Next.js features including App Router
- 📱 **Mobile-First** - Fully responsive design that works on all devices
- ⚡ **Server-Side Rendering** - Fast page loads with SSR support
- 🖼️ **Image Optimization** - Optimized images using Next.js Image component
- 📄 **File-Based Routing** - Clean routing with Next.js file-based system

## Pages

- **Home** (`/`) - Hero section, skills showcase, and featured projects
- **About** (`/about`) - Personal information, experience, and education
- **Projects** (`/projects`) - Full portfolio of projects with filtering
- **Contact** (`/contact`) - Contact form and social links

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Add your images to the `public/images/` directory:
   - `profile.jpg` - Your profile picture (recommended: 500x500px)
   - `project-1.jpg` through `project-6.jpg` - Project screenshots (recommended: 800x600px)

4. Update your personal information in `data/portfolio.ts`:
   - Name, title, location, email
   - Bio and long bio
   - Skills and technologies
   - Projects with descriptions, images, and links

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Update Personal Information

Edit `data/portfolio.ts` to customize:
- Personal details (name, email, location, bio)
- Skills and technologies
- Projects and project details

### Styling

- Global styles: `app/globals.css`
- Component styles: Tailwind CSS classes
- Custom CSS: Add to `app/globals.css` under `@layer components`

### Images

Place your images in the `public/images/` directory:
- Profile: `public/images/profile.jpg`
- Projects: `public/images/project-1.jpg`, `project-2.jpg`, etc.

For placeholder images during development, you can use services like:
- [Placeholder.com](https://via.placeholder.com)
- [Unsplash](https://unsplash.com)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Images**: Next.js Image Component
- **Routing**: Next.js App Router (file-based)

## Project Structure

```
my-portfolio/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── PlaceholderImage.tsx
├── data/
│   └── portfolio.ts
├── public/
│   └── images/
│       ├── profile.jpg
│       ├── project-1.jpg
│       └── ...
├── types/
│   └── index.ts
└── package.json
```

## License

This project is open source and available for personal and commercial use.
