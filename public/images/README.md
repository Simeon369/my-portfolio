# Images Directory

This directory contains all the images used in the portfolio website.

## Required Images

### Profile Picture
- **File**: `profile.jpg`
- **Recommended Size**: 500x500px
- **Format**: JPG or PNG
- **Usage**: Displayed on the home page and about page

### Project Screenshots
- **Files**: `project-1.jpg` through `project-6.jpg`
- **Recommended Size**: 800x600px
- **Format**: JPG or PNG
- **Usage**: Displayed on the projects page and home page

## Adding Your Images

1. **Profile Picture**:
   - Take or select a professional headshot
   - Resize to 500x500px (square)
   - Save as `profile.jpg` in this directory

2. **Project Images**:
   - Take screenshots of your projects
   - Resize to 800x600px (16:9 aspect ratio recommended)
   - Save as `project-1.jpg`, `project-2.jpg`, etc.
   - Update the project data in `data/portfolio.ts` to match your projects

## Image Optimization Tips

- Use tools like [TinyPNG](https://tinypng.com) or [Squoosh](https://squoosh.app) to compress images
- Keep file sizes under 500KB for faster page loads
- Use JPG for photos, PNG for graphics with transparency
- Next.js will automatically optimize images during build

## Placeholder Images

If you don't have images ready yet, the website will show broken image icons. You can use placeholder services temporarily:
- [Placeholder.com](https://via.placeholder.com)
- [Unsplash](https://unsplash.com)
- [Picsum Photos](https://picsum.photos)

Example placeholder URL:
```
https://via.placeholder.com/500x500/6366F1/FFFFFF?text=Profile+Photo
```

