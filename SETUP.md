# Portfolio Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Your Images**
   - Place your profile picture at: `public/images/profile.jpg`
   - Place project screenshots at: `public/images/project-1.jpg` through `project-6.jpg`
   - See `public/images/README.md` for detailed instructions

3. **Customize Your Information**
   - Edit `data/portfolio.ts`:
     - Update `personalInfo` with your name, title, location, email, and bio
     - Update `skills` with your actual skills and technologies
     - Update `projects` with your real projects (descriptions, technologies, links)

4. **Update Social Links**
   - Edit `components/Footer.tsx` to update social media links
   - Edit `components/Header.tsx` if you want to customize the navigation

5. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser

6. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Customization Checklist

- [ ] Add profile picture (`public/images/profile.jpg`)
- [ ] Add project images (`public/images/project-*.jpg`)
- [ ] Update personal information in `data/portfolio.ts`
- [ ] Update skills in `data/portfolio.ts`
- [ ] Update projects in `data/portfolio.ts`
- [ ] Update social links in `components/Footer.tsx`
- [ ] Update metadata in `app/layout.tsx` (title, description, keywords)
- [ ] Test all pages (Home, About, Projects, Contact)
- [ ] Test responsive design on mobile devices

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Other Platforms
- **Netlify**: Connect your Git repository and set build command to `npm run build`
- **AWS Amplify**: Connect your repository and configure build settings
- **Self-hosted**: Build with `npm run build` and serve with `npm start`

## Features Implemented

✅ File-based routing (Home, About, Projects, Contact)
✅ Server-side rendering with Next.js
✅ Image optimization with Next.js Image component
✅ Responsive design with Tailwind CSS
✅ Modern UI with smooth animations
✅ Contact form (frontend only - connect to backend as needed)
✅ SEO-friendly metadata
✅ Mobile navigation menu

## Next Steps

- Connect contact form to an email service (e.g., SendGrid, Resend)
- Add analytics (e.g., Google Analytics, Vercel Analytics)
- Add a blog section (optional)
- Integrate with a CMS for easier content management (optional)
- Add dark mode toggle (optional)

